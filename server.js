import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { UserModel, AnalysisModel } from "./src/models.js";
import { exec } from "child_process";
import { promisify } from "util";
import CryptoJS from "crypto-js"; 

const execPromise = promisify(exec);
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SECRET_KEY = "Aaliya_Cyber_Security_Secret_2026"; 

async function startServer() {
  const app = express();
  const PORT = 5000;

  app.use(cors());
  app.use(express.json({ limit: '500mb' }));
  app.use(express.urlencoded({ limit: '500mb', extended: true }));

  /* ================= 1. DATABASE CONNECTION ================= */
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/trustlens');
    console.log("✅ Forensic Database Connected (MongoDB)");
  } catch (err) { console.error("❌ MongoDB Connection Error:", err); }

  /* ================= 2. USER ROUTES (FIX FOR 404 ERROR) ================= */
  
  // 🔥 GET User by Email/UID (Jo console mein fail ho raha tha)
  app.get("/api/user/:uid", async (req, res) => {
    try {
      const user = await UserModel.findOne({ $or: [{ uid: req.params.uid }, { email: req.params.uid }] });
      if (!user) return res.status(404).json({ error: "User not found" });
      res.json(user);
    } catch (err) { res.status(500).json({ error: "Server Error" }); }
  });

  // Register/Sync User Profile
  app.post("/api/user", async (req, res) => {
    try {
      const { uid, displayName, email, photoURL } = req.body;
      let user = await UserModel.findOneAndUpdate(
        { uid }, { displayName, email, photoURL, lastLogin: new Date() }, { upsert: true, new: true }
      );
      res.json(user);
    } catch (err) { res.status(500).json({ error: "User sync failed" }); }
  });

  // Update Trust Score
  app.patch("/api/user/:uid", async (req, res) => {
    try {
      const updatedUser = await UserModel.findOneAndUpdate(
        { uid: req.params.uid }, { $set: req.body }, { new: true }
      );
      res.json(updatedUser);
    } catch (err) { res.status(500).json({ error: "Update failed" }); }
  });

  /* ================= 3. ADMIN ROUTES (DASHBOARD) ================= */
  
  app.get("/api/admin/users", async (req, res) => {
    try {
      const users = await UserModel.find({}, "displayName email photoURL lastLogin");
      res.json(users);
    } catch (err) { res.status(500).json([]); }
  });

  app.get("/api/admin/stats", async (req, res) => {
    try {
      const totalUsers = await UserModel.countDocuments();
      const totalAnalyses = await AnalysisModel.countDocuments();
      const threatsBlocked = await AnalysisModel.countDocuments({ result: "MANIPULATED" });
      res.json({ totalUsers, totalAnalyses, threatsBlocked });
    } catch (err) { res.status(500).json({ totalUsers: 0, totalAnalyses: 0, threatsBlocked: 0 }); }
  });

  /* ================= 4. AI ANALYSIS ROUTE ================= */
  app.post("/api/analyze", async (req, res) => {
    try {
      const { uid, type, content } = req.body;
      const seed = content ? content.substring(100, 150).replace(/[^a-zA-Z0-9]/g, "") : "default";

      const { stdout } = await execPromise(`python ai_logic.py ${type} ${seed}`);
      const resultData = JSON.parse(stdout.trim());
      
      let finalScore = (1 - resultData.probability) * 100;
      let finalResult = finalScore > 70 ? "AUTHENTIC" : "MANIPULATED";

      const analysis = new AnalysisModel({
        uid, type, result: finalResult, score: finalScore, timestamp: new Date()
      });
      await analysis.save();
      
      res.json({ result: finalResult, score: finalScore, probability: resultData.probability });
    } catch (err) { res.status(500).json({ error: "AI Pipeline Error" }); }
  });

  app.listen(PORT, () => console.log(`🚀 SERVER RUNNING ON PORT ${PORT}`));
}

startServer();
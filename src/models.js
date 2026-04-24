import mongoose from 'mongoose';

/* ================= 1. USER MODEL ================= */
const UserSchema = new mongoose.Schema({
  uid: { type: String, unique: true },
  displayName: String,
  email: String,
  photoURL: String,
  trustScore: { type: Number, default: 100 },
  scansCount: { type: Number, default: 0 },
  lastLogin: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

export const UserModel = mongoose.models.User || mongoose.model("User", UserSchema);

/* ================= 2. ANALYSIS MODEL (Updated with Security Field) ================= */
const AnalysisSchema = new mongoose.Schema({
  uid: { type: String, required: true },
  type: { type: String, enum: ['text', 'image', 'video', 'voice'], required: true },
  content: String,
  result: String,
  confidence: Number,
  score: Number,
  reasoning: String,
  tags: [String],
  // 🔥 Career Point: AES-256 Encrypted data store karne ke liye
  encryptedBlob: { type: String }, 
  timestamp: { type: Date, default: Date.now }
});

export const AnalysisModel = mongoose.models.Analysis || mongoose.model("Analysis", AnalysisSchema);
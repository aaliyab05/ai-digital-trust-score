import React, { useState } from 'react';
import { 
  Shield, Search, Image as ImageIcon, Video, ArrowRight, 
  Fingerprint, Cpu, Lock, ScanFace, Loader2, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LandingPage({ onLogin, isLoggedIn }) {
  const [showLogin, setShowLogin] = useState(false);
  const [loginStep, setLoginStep] = useState(1); // 1: Form, 2: Biometric
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate initial credential check
    setTimeout(() => {
      setLoading(false);
      setLoginStep(2);
    }, 1200);
  };

  const triggerBiometricAuth = () => {
    setLoading(true);
    // Simulate Face + Fingerprint scan (LinkedIn Style)
    setTimeout(() => {
      if (formData.name && formData.email) {
        onLogin(formData);
        setShowLogin(false);
        setLoginStep(1);
      }
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen text-white bg-[#020617] overflow-x-hidden selection:bg-green-500/30 font-sans">
      
      {/* BACKGROUND DECORATION */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-green-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/10 blur-[150px] rounded-full" />
      </div>

      {/* NAVBAR */}
      {!isLoggedIn && (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <Shield className="text-black w-6 h-6" />
              </div>
              <span className="font-bold text-2xl tracking-tight italic">TrustLens<span className="text-green-500">AI</span></span>
            </div>

            <button
              onClick={() => setShowLogin(true)}
              className="px-8 py-2.5 bg-green-500 text-black rounded-full font-black uppercase text-[10px] tracking-[0.2em] hover:bg-white transition-all duration-300"
            >
              Secure Login
            </button>
          </div>
        </nav>
      )}

      {/* 🔥 LINKEDIN STYLE BIOMETRIC LOGIN MODAL */}
      <AnimatePresence>
        {showLogin && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              onClick={() => setShowLogin(false)}
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-[850px] grid grid-cols-1 md:grid-cols-2 bg-[#020617] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(34,197,94,0.1)] relative z-10"
            >
              <button onClick={() => setShowLogin(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white z-20"><X size={24}/></button>

              {/* Left Side: Branding */}
              <div className="p-10 bg-gradient-to-br from-slate-900 to-black border-r border-white/5 flex flex-col justify-center">
                <div className="mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Shield className="text-white" size={20} />
                  </div>
                  <span className="text-blue-500 font-black tracking-widest text-[9px] uppercase">Secure Gateway</span>
                </div>
                <h2 className="text-4xl font-black text-white leading-tight mb-6 italic">Welcome to DeepScan</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-10">
                  Authenticate to access the forensic suite. Your session is protected by military-grade encryption.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-[9px] font-black text-green-500 uppercase tracking-widest"><Lock size={14}/> AES-256 Active</div>
                  <div className="flex items-center gap-4 text-[9px] font-black text-blue-500 uppercase tracking-widest"><Cpu size={14}/> Neural Handshake</div>
                </div>
              </div>

              {/* Right Side: Auth Logic */}
              <div className="p-10 flex flex-col justify-center bg-slate-900/20">
                <AnimatePresence mode="wait">
                  {loginStep === 1 ? (
                    <motion.form key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleInitialSubmit} className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-black text-white italic">Account Access</h3>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Enter Forensic ID</p>
                      </div>
                      <div className="space-y-4">
                        <input required type="text" placeholder="Full Name" className="w-full bg-black/50 border border-white/10 rounded-2xl py-4 px-6 text-white focus:border-blue-500 transition-all outline-none" onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                        <input required type="email" placeholder="Email Address" className="w-full bg-black/50 border border-white/10 rounded-2xl py-4 px-6 text-white focus:border-blue-500 transition-all outline-none" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                      </div>
                      <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all">
                        {loading ? <Loader2 className="animate-spin" /> : <>Continue <ArrowRight size={18}/></>}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center space-y-10">
                      <div>
                        <h3 className="text-2xl font-black text-white italic">Verifying Identity</h3>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Biometric Handshake</p>
                      </div>
                      <div className="flex justify-center gap-8">
                        <div className="relative w-28 h-28 bg-black/60 rounded-3xl border border-white/10 flex flex-col items-center justify-center gap-2">
                          <ScanFace size={40} className="text-blue-500" />
                          <span className="text-[8px] font-black text-slate-500 uppercase">Face ID</span>
                          <motion.div animate={{ y: [0, 110, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="absolute inset-x-0 top-0 h-1 bg-blue-500 shadow-[0_0_15px_blue]"/>
                        </div>
                        <div onClick={triggerBiometricAuth} className="w-28 h-28 bg-black/60 rounded-3xl border border-white/10 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-green-500 hover:bg-green-500/5 transition-all group">
                          <Fingerprint size={40} className="text-green-500 group-hover:scale-110 transition-transform" />
                          <span className="text-[8px] font-black text-slate-500 uppercase">Touch ID</span>
                        </div>
                      </div>
                      <button onClick={triggerBiometricAuth} disabled={loading} className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] hover:text-white transition-colors">
                        {loading ? "Decrypting Protocol..." : "Hold Fingerprint to Authorize"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative pt-48 pb-32 text-center px-6 z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col items-center">
          <div className="mb-6 px-6 py-2 rounded-full border border-green-500/30 bg-green-500/5 text-green-400 text-[10px] font-black tracking-[0.2em] uppercase flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Neural Forensic Engine Active
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
            Deepfakes are everywhere. <br />
            <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 text-transparent bg-clip-text italic">
              So are we.
            </span>
          </h1>

          <p className="text-slate-400 max-w-2xl text-lg mb-12 font-medium">
            Unmask digital deception with our AI-powered forensic suite. 
            Real-time neural analysis for image and text integrity.
          </p>

          <button
            onClick={() => isLoggedIn ? onLogin() : setShowLogin(true)}
            className="group px-12 py-5 bg-green-500 text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white transition-all shadow-2xl shadow-green-500/20 flex items-center gap-4"
          >
            Start Analysis <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section className="relative z-10 px-6 pb-40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          <FeatureCard 
            icon={<Video className="w-8 h-8 text-green-400" />}
            title="Video Forensics"
            desc="Frame-by-frame temporal analysis to detect facial morphing and synthetic artifacts."
          />
          <FeatureCard 
            icon={<ImageIcon className="w-8 h-8 text-emerald-400" />}
            title="Image Verification"
            desc="Analyze noise patterns and pixel distribution to identify AI-generated visuals."
          />
          <FeatureCard 
            icon={<Search className="w-8 h-8 text-green-500" />}
            title="NLP Validation"
            desc="Linguistic fingerprinting to identify bot-generated misinformation and fake news."
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 text-center py-12 border-t border-white/5 bg-black/40">
        <div className="flex justify-center gap-10 mb-8 text-slate-600">
            <Lock size={20} /> <Fingerprint size={20} /> <Cpu size={20} />
        </div>
        <p className="text-slate-500 text-[10px] font-black tracking-[0.5em] uppercase italic">TRUSTLENS-AI FORENSICS LAB // 2026</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <motion.div 
      whileHover={{ y: -12 }}
      className="p-10 bg-white/[0.02] border border-white/5 rounded-[2.5rem] backdrop-blur-3xl hover:border-green-500/40 transition-all group"
    >
      <div className="mb-8 p-5 bg-black/40 rounded-2xl w-fit group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-black text-2xl mb-4 italic group-hover:text-green-400 transition-colors uppercase tracking-tight">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
    </motion.div>
  );
}
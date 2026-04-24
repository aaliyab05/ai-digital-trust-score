import React, { useState } from 'react';
import { Shield, Fingerprint, ScanFace, Lock, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ForensicLogin({ isOpen, onClose, onLogin }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1200);
  };

  const startBiometricAuth = () => {
    setLoading(true);
    setTimeout(() => {
      onLogin({ 
        name: "Aaliya Shakil", 
        email: "aaliyabetgeri3@gmail.com",
        photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aaliya" 
      });
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-[850px] grid grid-cols-1 md:grid-cols-2 bg-[#020617] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.2)] relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white z-10"><X size={24}/></button>

        {/* Left Side: Branding */}
        <div className="p-10 bg-gradient-to-br from-[#1e293b] to-[#020617] border-r border-white/5 flex flex-col justify-center">
          <div className="mb-8 flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Shield className="text-white" size={28} />
            </div>
            <span className="text-blue-500 font-black tracking-[0.2em] text-[10px] uppercase">Secure Gateway</span>
          </div>
          <h2 className="text-4xl font-black text-white leading-tight mb-6 italic">Welcome to TrustLens</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-10">
            Authenticate to access the world's most advanced forensic suite. Your session is protected by AES-256 encryption.
          </p>
          <div className="space-y-5">
            <div className="flex items-center gap-4 text-[10px] font-black text-green-500 uppercase tracking-widest"><Lock size={16}/> Hardware Encrypted</div>
            <div className="flex items-center gap-4 text-[10px] font-black text-blue-500 uppercase tracking-widest"><ScanFace size={16}/> AI Neural Handshake</div>
          </div>
        </div>

        {/* Right Side: Action Area */}
        <div className="p-10 flex flex-col justify-center bg-slate-900/30">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.form key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleInitialSubmit} className="space-y-6">
                <h3 className="text-2xl font-black text-white italic">Account Access</h3>
                <div className="space-y-4">
                  <input type="email" placeholder="Forensic ID (Email)" required className="w-full bg-black/50 border border-white/10 rounded-2xl py-5 px-6 text-white outline-none focus:border-blue-500 transition-all"/>
                  <input type="password" placeholder="Passcode" required className="w-full bg-black/50 border border-white/10 rounded-2xl py-5 px-6 text-white outline-none focus:border-blue-500 transition-all"/>
                </div>
                <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all">
                  {loading ? <Loader2 className="animate-spin"/> : "Continue to Secure Portal"}
                </button>
              </motion.form>
            ) : (
              <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-10">
                <h3 className="text-2xl font-black text-white italic">Verifying Identity</h3>
                <div className="flex justify-center gap-8">
                  <div className="relative w-28 h-28 bg-black/60 rounded-3xl border border-white/10 flex flex-col items-center justify-center gap-3">
                    <ScanFace size={40} className="text-blue-500" />
                    <span className="text-[9px] font-black text-slate-500 uppercase">Face ID</span>
                    <motion.div animate={{ y: [0, 110, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="absolute inset-x-0 top-0 h-1 bg-blue-500 shadow-[0_0_15px_blue]"/>
                  </div>
                  <div onClick={startBiometricAuth} className="w-28 h-28 bg-black/60 rounded-3xl border border-white/10 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-green-500 hover:bg-green-500/5 transition-all group">
                    <Fingerprint size={40} className="text-green-500 group-hover:scale-110 transition-transform" />
                    <span className="text-[9px] font-black text-slate-500 uppercase">Touch ID</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-loose italic">Hold Fingerprint to authorize forensic session</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
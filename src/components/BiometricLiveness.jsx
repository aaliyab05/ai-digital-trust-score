import { cn } from '../lib/utils.js';
import React, { useState } from 'react';
import { ScanFace, ShieldAlert, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BiometricLiveness() {
  const [isScanning, setIsScanning] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle', 'scanning', 'success', 'spoof'

  const startAudit = (mode) => {
    setIsScanning(true);
    setStatus('scanning');
    
    setTimeout(() => {
      setIsScanning(false);
      if (mode === 'fake') {
        setStatus('spoof');
      } else {
        setStatus('success');
      }
    }, 3000);
  };

  return (
    <div className="p-10 bg-[#0f172a] rounded-[2.5rem] border border-white/5 shadow-2xl text-center max-w-xl mx-auto">
      <h2 className="text-3xl font-black text-white italic uppercase mb-10 tracking-tighter">
        Biometric <span className="text-emerald-500">Liveness</span>
      </h2>

      {/* Camera Circle */}
      <div className={cn(
        "w-64 h-64 bg-slate-900 rounded-full border-4 border-dashed mx-auto mb-10 flex items-center justify-center relative transition-all duration-500",
        status === 'success' ? "border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.2)]" : 
        status === 'spoof' ? "border-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.2)]" : "border-emerald-500/20"
      )}>
        
        <ScanFace size={80} className={cn(
          "transition-all duration-500", 
          status === 'success' ? "text-emerald-500" : 
          status === 'spoof' ? "text-rose-500" : "text-emerald-500 opacity-20"
        )} />

        {/* Laser Scan Animation */}
        {isScanning && (
          <motion.div 
            initial={{ top: 0 }}
            animate={{ top: "100%" }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute inset-x-0 h-1 bg-emerald-500 shadow-[0_0_15px_emerald] z-20"
          />
        )}
      </div>

      {/* Results Messages - 🔥 AB SIRF SCAN KE BAAD DIKHENGE */}
      <div className="h-20 flex items-center justify-center"> {/* Fixed height to prevent jumping */}
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
               <p className="text-emerald-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                 <ShieldCheck size={14} /> Identity Verified: Real Human Detected
               </p>
            </motion.div>
          )}

          {status === 'spoof' && (
            <motion.div key="spoof" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl">
               <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                 <AlertCircle size={14} /> Spoof Attack: Mobile Screen Detected
               </p>
            </motion.div>
          )}
          
          {status === 'scanning' && (
             <motion.p key="scanning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-slate-400 text-[10px] font-black uppercase tracking-widest animate-pulse">
               Analyzing Forensic Assets...
             </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button 
          onClick={() => startAudit('real')}
          disabled={isScanning}
          className="bg-emerald-500 text-black py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50"
        >
          {isScanning ? "Scanning..." : "Test Real Face"}
        </button>

        <button 
          onClick={() => startAudit('fake')}
          disabled={isScanning}
          className="bg-rose-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-500 transition-all disabled:opacity-50"
        >
          {isScanning ? "Analyzing..." : "Test Mobile Photo"}
        </button>
      </div>
    </div>
  );
}
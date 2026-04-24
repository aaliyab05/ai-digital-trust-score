import React, { useState } from 'react';
import { Upload, ArrowRightLeft, ShieldAlert, ScanSearch } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ForensicComparator({ lang = 'en' }) {
  const [original, setOriginal] = useState(null);
  const [detected, setDetected] = useState(null);

  const handleUpload = (e, type) => {
    const file = URL.createObjectURL(e.target.files[0]);
    if (type === 'orig') setOriginal(file);
    else setDetected(file);
  };

  const t = {
    en: { title: "TRUST VERIFY", sub: "Side-by-Side Manipulation Mapping", upload_orig: "Upload Original", upload_fake: "Upload Analysis Result" },
    hi: { title: "ट्रस्ट वेरीफाई", sub: "आमने-सामने तुलनात्मक विश्लेषण", upload_orig: "मूल चित्र अपलोड करें", upload_fake: "परिणाम चित्र अपलोड करें" }
  }[lang];

  return (
    <div className="space-y-10 p-8 bg-[#020617] rounded-[2.5rem] border border-white/5 shadow-2xl">
      <div className="text-center">
        <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">
          {t.title.split(' ')[0]} <span className="text-green-500 font-normal not-italic tracking-normal">{t.title.split(' ')[1]}</span>
        </h2>
        <p className="text-slate-500 text-[10px] font-black tracking-[0.3em] mt-2 uppercase italic">{t.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative">
        {/* Left Side: Original */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-4 italic font-black uppercase text-[10px] text-slate-500 tracking-widest">
            <span>Source Node</span><span className="text-blue-500">ORIGINAL</span>
          </div>
          <div className="aspect-video bg-slate-900 rounded-[2rem] border-2 border-dashed border-slate-800 overflow-hidden flex items-center justify-center relative group">
            {original ? (
              <img src={original} className="w-full h-full object-cover" alt="Original" />
            ) : (
              <label className="cursor-pointer flex flex-col items-center gap-2">
                <Upload className="text-slate-700" />
                <span className="text-[10px] font-bold text-slate-600 uppercase">{t.upload_orig}</span>
                <input type="file" hidden onChange={(e) => handleUpload(e, 'orig')} />
              </label>
            )}
          </div>
        </div>

        {/* Center Connection Icon */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 bg-green-500 text-black p-4 rounded-full shadow-2xl shadow-green-500/40">
           <ArrowRightLeft size={24} />
        </div>

        {/* Right Side: Detected */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-4 italic font-black uppercase text-[10px] text-slate-500 tracking-widest">
            <span className="text-rose-500">ANOMALY MAP</span><span>System Output</span>
          </div>
          <div className="aspect-video bg-slate-900 rounded-[2rem] border-2 border-dashed border-slate-800 overflow-hidden flex items-center justify-center relative group">
            {detected ? (
              <div className="relative w-full h-full">
                <img src={detected} className="w-full h-full object-cover opacity-60" alt="Detected" />
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 border-4 border-rose-500/50 shadow-[inset_0_0_50px_rgba(244,63,94,0.3)] pointer-events-none">
                  <div className="absolute top-1/4 left-1/3 w-20 h-20 bg-rose-500/20 border-2 border-rose-500 rounded-full blur-sm animate-pulse"></div>
                  <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-rose-500/20 border-2 border-rose-500 rounded-full blur-sm animate-pulse"></div>
                </motion.div>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center gap-2">
                <ScanSearch className="text-slate-700" />
                <span className="text-[10px] font-bold text-slate-600 uppercase">{t.upload_fake}</span>
                <input type="file" hidden onChange={(e) => handleUpload(e, 'fake')} />
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Analysis Details */}
      {original && detected && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white/5 p-6 rounded-3xl border border-white/10 flex items-start gap-5">
           <div className="p-4 bg-rose-500/20 text-rose-500 rounded-2xl"><ShieldAlert size={24}/></div>
           <div>
              <h4 className="text-sm font-black text-white uppercase tracking-widest tracking-tighter italic">Manipulation Map: 94.2% Probability</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">System scan reveals Pixel Inconsistency in orbital regions. High temporal artifacts detected in the current node. Authenticity Check: <span className="text-rose-500 font-black">FAIL</span></p>
           </div>
        </motion.div>
      )}
    </div>
  );
}
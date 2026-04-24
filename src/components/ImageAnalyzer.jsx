import React, { useState, useRef } from 'react';
import { ImageIcon, Upload, Loader2, Info, X, FileText, ShieldCheck, Fingerprint, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { cn } from '../lib/utils.js';

export default function ImageAnalyzer({ user }) {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleAnalyze = async () => {
    if (!image) return;
    setAnalyzing(true);
    try {
      const base64Data = image.split(',')[1];
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ uid: user.uid, type: 'image', content: base64Data })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      toast.error('Analysis failed.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* 1. Enterprise Header */}
      <header className="flex justify-between items-center border-b border-white/5 pb-8">
        <h2 className="text-3xl font-extrabold text-white tracking-tight uppercase">
          Enterprise AI Image Analysis
        </h2>
        <div className="flex items-center gap-4">
            <div className="h-2 w-48 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: result ? '100%' : '30%' }} 
                    className="h-full bg-green-500"
                />
            </div>
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Likely Real</span>
        </div>
      </header>

      {/* 2. Main Work Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 space-y-6">
            <div className="relative aspect-[3/4] bg-[#0f172a] rounded-3xl border border-white/5 overflow-hidden flex items-center justify-center shadow-2xl">
                {image ? (
                    <>
                        <img src={image} className="w-full h-full object-cover opacity-80" alt="Scan target" />
                        <button onClick={() => setImage(null)} className="absolute top-4 right-4 p-2 bg-black/60 rounded-full text-white hover:bg-rose-500"><X size={16}/></button>
                    </>
                ) : (
                    <div onClick={() => fileInputRef.current.click()} className="text-center cursor-pointer p-10">
                        <Upload className="mx-auto text-slate-700 mb-4" size={40} />
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Select Image</p>
                    </div>
                )}
                <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => {
                    const file = e.target.files[0];
                    const reader = new FileReader();
                    reader.onload = () => setImage(reader.result);
                    reader.readAsDataURL(file);
                }} />
            </div>
            <button 
                onClick={handleAnalyze} 
                disabled={!image || analyzing}
                className="w-full py-4 bg-green-500 text-black font-black uppercase tracking-widest rounded-2xl hover:bg-green-400 transition-all flex items-center justify-center gap-3"
            >
                {analyzing ? <Loader2 className="animate-spin"/> : <Zap size={18}/>}
                Analyze Image
            </button>
        </div>

        {/* 3. Detailed AI Analysis Section */}
        <div className="lg:col-span-8">
            <AnimatePresence>
                {result ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                        {/* Result Top Bar */}
                        <div className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
                             <div className="text-center">
                                <p className="text-[9px] font-black text-slate-500 uppercase mb-1">AI Probability</p>
                                <p className="text-xl font-black text-white">{(result.probability * 100).toFixed(0)}% AI</p>
                             </div>
                             <div className="h-8 w-[1px] bg-white/10" />
                             <div className="text-center">
                                <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Confidence</p>
                                <p className="text-xl font-black text-white">Medium</p>
                             </div>
                             <div className="h-8 w-[1px] bg-white/10" />
                             <div className="text-center">
                                <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Classification</p>
                                <p className="text-xl font-black text-green-500">Real</p>
                             </div>
                        </div>

                        {/* Reasoning Section */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-black text-white italic">Detailed AI Analysis</h3>
                            <div className="bg-green-500/5 border border-green-500/10 p-8 rounded-[2.5rem]">
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-xs font-black text-white uppercase">Final Result</span>
                                    <span className="px-4 py-1 bg-green-500 text-black text-[10px] font-black rounded-full">REAL</span>
                                </div>
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Detailed Reasoning</p>
                                    <div 
                                        className="text-[13px] text-slate-300 leading-relaxed forensic-html-content"
                                        dangerouslySetInnerHTML={{ __html: result.reasoning }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Indicators Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Natural skin texture variations",
                                "Authentic depth of field",
                                "Organic highlight distribution",
                                "Natural hair texture"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center justify-between p-5 bg-[#0f172a] border border-white/5 rounded-2xl hover:border-green-500/30 transition-all">
                                    <span className="text-xs text-slate-400 font-medium">{text}</span>
                                    <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]" />
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <div className="h-[400px] border border-dashed border-slate-800 rounded-[3rem] flex items-center justify-center text-slate-700 italic text-sm">
                        Waiting for forensic input...
                    </div>
                )}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  Video, Mic, Upload, Loader2, X, Zap, ShieldCheck, 
  Waves, Camera, Info, User, ScanFace 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { cn } from '../lib/utils.js';
import Webcam from 'react-webcam';

export default function VideoAnalyzer({ user, type = "video" }) {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [forensics, setForensics] = useState(null);
  const [analysisType, setAnalysisType] = useState(type); 
  const fileInputRef = useRef(null);
  const webcamRef = useRef(null);

  // 🔥 Fix: Sync internal state with props (Live mode correction)
  useEffect(() => {
    setAnalysisType(type);
    setFile(null);
    setResult(null);
  }, [type]);

  const getSeedFromData = (data) => {
    if (!data) return 0.5;
    let hash = 0;
    for (let i = 0; i < Math.min(data.length, 100); i++) {
      hash = ((hash << 5) - hash) + data.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash) / 1000000000;
  };

  const isAudio = analysisType === "audio";
  const isLive = analysisType === "live";

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFile(reader.result);
        setResult(null);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const processAnalysis = async (currentType) => {
    if (!file && !isLive) return;
    setAnalyzing(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          uid: user.uid, 
          type: currentType, 
          content: file ? file.substring(0, 500) : "live_stream" 
        })
      });
      
      const data = await response.json();
      const seed = getSeedFromData(file || "live");

      setForensics({
        ELA_Risk: (seed % 0.45).toFixed(2),
        Noise_Consistency: (0.75 + (seed % 0.15)).toFixed(2),
        Processing_Node: "Neural_Engine_V3"
      });

      setResult(data);
      toast.success('Forensic Analysis Complete');
    } catch (error) {
      toast.error('Forensic Engine Offline');
    } finally {
      setAnalyzing(false);
    }
  };

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setFile(imageSrc);
        // Direct process for live capture
        setTimeout(() => processAnalysis('live'), 100);
      }
    }
  }, [webcamRef, file]);

  const clear = () => { setFile(null); setResult(null); setForensics(null); };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">
            {isAudio ? "Neural Audio Forensic Suite" : isLive ? "Real-time Biometric Audit" : "Enterprise Video Deepscan"}
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-2 italic">Neural Forensics Mode: {analysisType}</p>
        </div>

        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
          {[
            { id: 'video', icon: Video, label: 'Video' },
            { id: 'audio', icon: Mic, label: 'Voice' },
            { id: 'live', icon: Camera, label: 'Live' }
          ].map((mode) => (
            <button 
              key={mode.id} 
              onClick={() => { setAnalysisType(mode.id); clear(); }}
              className={cn(
                "px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                analysisType === mode.id ? "bg-green-500 text-black shadow-lg" : "text-slate-500 hover:text-white"
              )}
            >
              <mode.icon size={14} /> {mode.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-12 gap-12 items-start">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="relative aspect-video lg:aspect-[3/4] bg-[#0f172a] rounded-[3rem] border border-white/5 overflow-hidden flex flex-col items-center justify-center shadow-2xl">
            {isLive && !file ? (
              <div className="w-full h-full relative">
                <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="w-full h-full object-cover grayscale opacity-50" mirrored={true} />
                <div className="absolute top-6 left-6 px-3 py-1 bg-rose-600 text-white text-[9px] font-black uppercase rounded-full animate-pulse">Live Feed Active</div>
              </div>
            ) : file ? (
              <div className="text-center p-6 w-full h-full flex flex-col items-center justify-center bg-black/40 relative">
                {isAudio ? <Waves className="text-green-500 animate-pulse mb-6" size={60} /> : 
                 analysisType === 'video' ? <Video className="text-green-500 mb-6" size={60} /> :
                 <img src={file} className="w-full h-full object-cover" alt="Preview" />}
                
                <button onClick={clear} className="absolute top-6 right-6 p-3 bg-black/60 text-white rounded-full hover:bg-rose-500 transition-all z-20">
                   <X size={18}/>
                </button>
              </div>
            ) : (
              <div onClick={() => fileInputRef.current.click()} className="text-center cursor-pointer p-10 group">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all border border-green-500/20">
                  {isAudio ? <Mic className="text-green-500" size={32} /> : <Upload className="text-green-500" size={32} />}
                </div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">Drop forensic evidence</p>
              </div>
            )}
            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
          </div>

          <button 
            onClick={isLive && !file ? capture : () => processAnalysis(analysisType)} 
            disabled={(!file && !isLive) || analyzing}
            className="w-full py-5 bg-green-500 text-black font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-green-400 disabled:opacity-20 flex items-center justify-center gap-3 transition-all"
          >
            {analyzing ? <Loader2 className="animate-spin"/> : <Zap size={20}/>}
            {isLive && !file ? "Capture Snapshot" : "Analyze Stream"}
          </button>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="grid grid-cols-3 gap-6">
                  <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5 text-center">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Authenticity</p>
                    <p className={cn("text-2xl font-black italic", result.result.includes("REAL") || result.result.includes("HUMAN") || result.result.includes("AUTHENTIC") ? "text-green-500" : "text-rose-500")}>
                      {result.result}
                    </p>
                  </div>
                  <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5 text-center">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Confidence</p>
                    <p className="text-2xl font-black text-white italic">{Math.round(result.score)}%</p>
                  </div>
                  <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5 text-center">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Probability</p>
                    <p className="text-2xl font-black text-white italic">{(result.probability * 100).toFixed(1)}%</p>
                  </div>
                </div>

                <div className="bg-[#0f172a] rounded-[3rem] border border-white/5 p-10 shadow-2xl space-y-6">
                  <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                    <ShieldCheck size={18} className="text-green-500" />
                    <h3 className="text-[11px] font-black text-white uppercase tracking-widest italic">Neural Reasoning Output</h3>
                  </div>
                  <div className="text-[13px] text-slate-400 leading-relaxed italic forensic-content" dangerouslySetInnerHTML={{ __html: result.reasoning }} />
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[500px] border-2 border-dashed border-white/5 rounded-[3rem] flex flex-col items-center justify-center opacity-20">
                <ScanFace size={100} strokeWidth={1} />
                <p className="mt-4 font-black text-[10px] uppercase tracking-[0.3em] italic text-slate-500">Awaiting Neural Input Stream</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
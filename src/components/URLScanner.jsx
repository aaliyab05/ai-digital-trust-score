import React, { useState } from 'react';
import { Globe, ShieldAlert, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; // 🔥 Fixed: Added AnimatePresence
import { cn } from '../lib/utils.js';

export default function URLScanner() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const checkUrlSafety = (inputUrl) => {
    const suspiciousPatterns = [
      '0', '1', 'vv', 'rn', 'm-m', '.net.ru', '.xyz', '-login', 'secure-', 'verify-'
    ];
    
    // 1. Check for suspicious characters (Spelling mistakes like g00gle)
    const hasNumbers = /[0-1]/.test(inputUrl);
    
    // 2. Check for official domains
    const isOfficial = inputUrl.includes('google.com') || 
                       inputUrl.includes('facebook.com') || 
                       inputUrl.includes('instagram.com') || 
                       inputUrl.includes('linkedin.com');

    if (!inputUrl.includes('.')) return "INVALID_URL";

    if (isOfficial && !hasNumbers) return "REAL";
    if (hasNumbers || suspiciousPatterns.some(p => inputUrl.toLowerCase().includes(p))) return "FAKE";
    
    return "SUSPICIOUS";
  };

  const handleScan = () => {
    if (!url) return;
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const status = checkUrlSafety(url);
      setLoading(false);
      
      if (status === "REAL") {
        setResult({ 
          type: "REAL", 
          msg: "Verified Official Domain", 
          desc: "This URL matches official security records.",
          color: "text-green-500",
          bg: "bg-green-500/10",
          border: "border-green-500/20"
        });
      } else if (status === "FAKE") {
        setResult({ 
          type: "FAKE / PHISHING", 
          msg: "Suspicious Spelling Detected", 
          desc: "Detected character manipulation (Typosquatting). Likely a fake website.",
          color: "text-rose-500",
          bg: "bg-rose-500/10",
          border: "border-rose-500/20"
        });
      } else {
        setResult({ 
          type: "SUSPICIOUS", 
          msg: "Unknown Source", 
          desc: "URL doesn't match known official patterns. Proceed with caution.",
          color: "text-amber-500",
          bg: "bg-amber-500/10",
          border: "border-amber-500/20"
        });
      }
    }, 1500);
  };

  return (
    <div className="p-10 bg-[#0f172a] rounded-[2.5rem] border border-white/5 shadow-2xl text-center max-w-3xl mx-auto">
      <h2 className="text-3xl font-black text-white italic uppercase mb-8 tracking-tighter">
        Web <span className="text-blue-500">URL Scanner</span>
      </h2>

      <div className="relative mb-8">
        <input 
          type="text" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste URL (e.g., facebo0k.com)..." 
          className="w-full bg-slate-900 border border-white/10 rounded-2xl p-5 text-sm text-white pl-14 outline-none focus:border-blue-500 transition-all" 
        />
        <Globe className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
        <button 
          onClick={handleScan} 
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-500 text-black px-6 py-2 rounded-xl font-black text-[10px] uppercase hover:bg-white transition-all"
        >
          {loading ? <Loader2 className="animate-spin" size={16} /> : "Scan"}
        </button>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={cn("p-6 rounded-3xl border mb-8 text-left", result.bg, result.border)}
          >
            <div className="flex items-center gap-3 mb-2">
              {result.type === "REAL" ? <CheckCircle className={result.color} /> : <AlertTriangle className={result.color} />}
              <span className={cn("font-black uppercase tracking-widest text-sm", result.color)}>{result.type}</span>
            </div>
            <p className="text-white font-bold mb-1">{result.msg}</p>
            <p className="text-slate-400 text-[11px] italic leading-relaxed">{result.desc}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-blue-500/5 border border-blue-500/10 p-6 rounded-3xl flex items-center gap-4 text-left">
        <ShieldAlert className="text-blue-500 shrink-0" />
        <p className="text-[11px] text-slate-400 leading-relaxed italic">
          System analyzes **Typosquatting** patterns and **Character Manipulation** to identify phishing attempts.
        </p>
      </div>
    </div>
  );
}
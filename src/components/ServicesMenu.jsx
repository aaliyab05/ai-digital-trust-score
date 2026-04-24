import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ImageIcon, TextCursorInput, Webhook, Fingerprint, 
  ChevronDown, Video, ArrowRightLeft, ShieldCheck, ScanFace, Mic, FileText 
} from 'lucide-react';
import { cn } from '../lib/utils.js';

export default function ServicesMenu({ setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    {
      label: "Visual Forensics",
      items: [
        { icon: ImageIcon, title: 'Trust Image', tab: 'image', desc: 'Neural Deepfake Audit' },
        { icon: Video, title: 'Video Detection', tab: 'video', desc: 'Temporal AI Check' },
        { icon: FileText, title: 'Document Audit', tab: 'doc', desc: 'Receipt Tampering Check' }, // Naya
      ]
    },
    {
      label: "Identity & Audio",
      items: [
        { icon: Mic, title: 'Voice Detector', tab: 'audio', desc: 'AI Voice Clone Audit' }, // Naya
        { icon: ScanFace, title: 'Biometric Liveness', tab: 'liveness', desc: 'Face Spoof Audit' },
        { icon: Fingerprint, title: 'Identity Audit', tab: 'history', desc: 'KYC Integrity Check' },
      ]
    },
    {
      label: "Cyber Integrity",
      items: [
        { icon: Webhook, title: 'URL Scanner', tab: 'url_scan', desc: 'Phishing Detection' },
        { icon: ArrowRightLeft, title: 'Trust Verify', tab: 'compare', desc: 'Forensic Comparator' },
      ]
    },
    {
      label: "NLP Engine",
      items: [
        { icon: TextCursorInput, title: 'Text Analysis', tab: 'text', desc: 'Semantic Verification' },
      ]
    }
  ];

  return (
    <div className="relative group" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-green-500 transition-all">
        Solutions <ChevronDown size={14} className={cn("transition-all duration-300", isOpen && "rotate-180 text-green-500")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: 10 }} 
            className="absolute top-full left-0 w-[750px] p-8 bg-[#0f172a]/95 backdrop-blur-3xl rounded-[2.5rem] border border-white/5 shadow-2xl z-[200] mt-4"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
                <ShieldCheck className="text-green-500" size={20} />
                <h3 className="text-[11px] font-black text-white uppercase tracking-[0.2em] italic">Enterprise Forensic Suite v2.0</h3>
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-8">
              {categories.map((cat, idx) => (
                <div key={idx} className="space-y-4">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.25em] pl-2">{cat.label}</p>
                  <div className="space-y-2">
                    {cat.items.map((item, i) => (
                      <div 
                        key={i} 
                        onClick={() => { setActiveTab(item.tab); setIsOpen(false); }} 
                        className="group/item flex items-center gap-4 p-4 rounded-2xl border border-transparent hover:border-green-500/20 hover:bg-green-500/5 transition-all cursor-pointer"
                      >
                        <div className="p-2.5 bg-white/5 rounded-xl group-hover/item:bg-green-500/10 transition-colors">
                           <item.icon className="text-slate-500 group-hover/item:text-green-500" size={20} />
                        </div>
                        <div>
                          <h4 className="text-[10px] font-black text-white uppercase italic group-hover/item:text-green-500 transition-colors">{item.title}</h4>
                          <p className="text-[8px] text-slate-500 mt-1 font-medium group-hover/item:text-slate-400 transition-colors">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
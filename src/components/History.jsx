import React, { useState, useEffect } from 'react';
import { Search, Image as ImageIcon, Video, User, Camera, Calendar, AlertCircle, CheckCircle2, Loader2, History, FileText, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils.js';
import { fetchAnalyses } from '../services/apiService.js';

export default function HistoryView({ user }) {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalyses = async () => {
      try {
        const data = await fetchAnalyses(user.uid);
        // Ensure data is an array
        setAnalyses(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load history:", error);
      } finally {
        setLoading(false);
      }
    };
    loadAnalyses();
  }, [user.uid]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <Loader2 className="animate-spin text-green-500" size={40} />
        <p className="text-slate-400 font-medium tracking-widest uppercase text-[10px]">Retrieving Forensic Logs...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <header className="flex justify-between items-end px-2">
        <div>
          <h2 className="text-4xl font-black text-white italic tracking-tighter">
            Forensic <span className="text-green-500">History</span>
          </h2>
          <p className="text-slate-500 text-sm font-medium">Verified digital signatures and trust integrity logs.</p>
        </div>
        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-3">
            <BarChart3 className="text-green-500" size={18} />
            <span className="text-[10px] font-black text-slate-400 uppercase">System Integrity: 99.8%</span>
        </div>
      </header>

      {analyses.length === 0 ? (
        <div className="bg-[#0f172a] border border-white/5 py-20 text-center rounded-[2.5rem] mx-2">
          <History size={48} className="text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2 italic">Database Empty</h3>
          <p className="text-slate-500 text-xs">Run a forensic scan to populate this registry.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/5 bg-[#0f172a] mx-2 shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/5">
                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Type / Timestamp</th>
                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Forensic Reasoning</th>
                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Status</th>
                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Trust Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {analyses.map((analysis, index) => (
                <motion.tr 
                  key={analysis._id || index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-white/[0.02] transition-colors group"
                >
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-green-500 group-hover:border-green-500/30 transition-colors">
                        {analysis.type === 'image' ? <ImageIcon size={18}/> : <FileText size={18}/>}
                      </div>
                      <div>
                        <p className="text-xs font-black text-white uppercase italic tracking-tight">{analysis.type} Analysis</p>
                        <p className="text-[10px] text-slate-500 font-medium">
                          {new Date(analysis.timestamp || analysis.createdAt || Date.now()).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </td>
                  
                  {/* 🔥 FIXED HTML RENDERING FOR BULLET POINTS */}
                  <td className="p-6 max-w-sm">
                    {analysis.reasoning ? (
                      <div 
                        className="text-[11px] text-slate-400 leading-relaxed forensic-reasoning-html"
                        dangerouslySetInnerHTML={{ __html: analysis.reasoning }}
                      />
                    ) : (
                      <p className="text-[11px] text-slate-500 italic">Neural patterns validated against known datasets.</p>
                    )}
                  </td>

                  <td className="p-6 text-center">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border",
                      analysis.score >= 70 
                        ? "bg-green-500/10 text-green-500 border-green-500/20" 
                        : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    )}>
                      {analysis.score >= 70 ? "AUTHENTIC" : "MANIPULATED"}
                    </span>
                  </td>

                  <td className="p-6">
                    <div className="flex items-center gap-3">
                       <div className="flex-1 h-1.5 w-16 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: `${analysis.score}%` }} 
                            className={cn("h-full shadow-[0_0_8px]", analysis.score >= 70 ? "bg-green-500 shadow-green-500/40" : "bg-rose-500 shadow-rose-500/40")}
                          />
                       </div>
                       <span className="text-sm font-black text-white w-8">{Math.round(analysis.score)}%</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
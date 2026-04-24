import React, { useState, useEffect } from 'react';
import { Users, BarChart3, AlertTriangle, Cpu, Globe, Clock, Database, Server, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils.js';
import { fetchAdminStats, fetchAllUsers } from '../services/apiService.js'; 

export default function Dashboard({ user }) {
  const [stats, setStats] = useState({ totalUsers: 0, totalAnalyses: 0, threatsBlocked: 0 });
  const [allUsers, setAllUsers] = useState([]); 
  const [activeReport, setActiveReport] = useState('nodes'); 

  useEffect(() => {
    const loadData = async () => {
      const s = await fetchAdminStats();
      if (s) setStats(s);
      const u = await fetchAllUsers(); 
      if (u) setAllUsers(u);
    };
    loadData();
    const interval = setInterval(loadData, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 p-6 text-slate-200">
      <h2 className="text-4xl font-black uppercase italic tracking-tighter text-white">Neural <span className="text-green-500">Command Center</span></h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MiniCard active={activeReport==='nodes'} onClick={()=>setActiveReport('nodes')} icon={<Users/>} label="Total Nodes" value={stats.totalUsers} color="blue" />
        <MiniCard active={activeReport==='audits'} onClick={()=>setActiveReport('audits')} icon={<BarChart3/>} label="Total Audits" value={stats.totalAnalyses} color="green" />
        <MiniCard active={activeReport==='threats'} onClick={()=>setActiveReport('threats')} icon={<AlertTriangle/>} label="Threats" value={stats.threatsBlocked} color="rose" />
        <MiniCard active={activeReport==='load'} onClick={()=>setActiveReport('load')} icon={<Cpu/>} label="Load" value="14.2%" color="amber" />
      </div>

      <div className="bg-slate-900/60 border border-white/10 rounded-[2.5rem] p-8 min-h-[350px]">
        <h3 className="text-sm font-black uppercase italic mb-8">Report Analysis: <span className="text-green-500">{activeReport}</span></h3>
        <AnimatePresence mode="wait">
          {activeReport === 'nodes' && (
            <motion.div key="nodes" initial={{opacity:0}} animate={{opacity:1}} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allUsers.length > 0 ? allUsers.map((u, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                  <div>
                    <p className="text-white font-bold">{u.displayName || 'User'}</p>
                    <p className="text-[10px] text-slate-500 font-mono italic">{u.email}</p>
                  </div>
                  <div className="text-[8px] bg-green-500/20 text-green-500 px-2 py-1 rounded font-black uppercase">Online</div>
                </div>
              )) : <p className="text-slate-500">No active nodes detected...</p>}
            </motion.div>
          )}
          {activeReport === 'audits' && (
            <motion.div key="audits" initial={{opacity:0}} animate={{opacity:1}} className="text-center w-full">
               <div className="flex items-end gap-2 h-24 justify-center">
                  {[30, 70, 45, 90, 60, 80, 40, 50, 75].map((h, i) => <div key={i} className="w-8 bg-green-500/20 border-t-2 border-green-500 rounded-t-sm" style={{ height: `${h}%` }} />)}
               </div>
               <p className="text-[10px] text-slate-500 uppercase mt-4 font-black italic">Audit Frequency Logs Active</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function MiniCard({ icon, label, value, color, onClick, active }) {
  const colors = { blue: "text-blue-500 border-blue-500/20", green: "text-green-500 border-green-500/20", rose: "text-rose-500 border-rose-500/20", amber: "text-amber-500 border-amber-500/20" };
  return (
    <div onClick={onClick} className={cn("bg-slate-900/40 border p-5 rounded-3xl cursor-pointer transition-all duration-300", colors[color], active ? "border-white/40 bg-slate-800 scale-[1.03] shadow-lg" : "opacity-60 hover:opacity-100")}>
      <div className="flex items-center gap-3 mb-2"><div className="p-2 bg-slate-800 rounded-lg">{icon}</div><p className="text-[10px] font-black text-slate-500 uppercase">{label}</p></div>
      <h3 className="text-3xl font-black text-white italic">{value}</h3>
    </div>
  );
}
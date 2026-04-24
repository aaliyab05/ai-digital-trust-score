import React, { useState, useEffect } from 'react';
import { 
  Users, Zap, ShieldAlert, Cpu, Globe, Server, 
  HardDrive, UserCheck, BarChart3, ShieldX, Database, Activity 
} from 'lucide-react';
import { cn } from '../lib/utils.js';
import { fetchAdminStats, fetchAllUsers } from '../services/apiService.js';

export default function AdminDashboard({ user }) {
  const [stats, setStats] = useState({ totalUsers: 0, totalAnalyses: 0, threatsBlocked: 0 });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 🔥 Default view 'nodes' rakha hai taaki niche detail dikhti rahe
  const [activeReport, setActiveReport] = useState('nodes');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [s, u] = await Promise.all([fetchAdminStats(), fetchAllUsers()]);
        setStats(s);
        setUsers(u);
      } catch (e) { console.error(e); } finally { setLoading(false); }
    };
    loadData();
  }, []);

  if (loading) return (
    <div className="h-[60vh] flex items-center justify-center font-black text-green-500 animate-pulse uppercase italic">
      Synchronizing_Neural_Network...
    </div>
  );

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-700">
      {/* HEADER */}
      <header className="border-b border-white/5 pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black text-white italic uppercase underline decoration-green-500 underline-offset-8">Neural Command Center</h2>
          <p className="text-slate-500 text-[9px] font-black uppercase mt-3 tracking-[0.4em]">Node Admin: {user?.email}</p>
        </div>
        <div className="text-[10px] font-mono text-green-500 bg-green-500/5 px-3 py-1 border border-green-500/20 rounded-md">
          STATUS: OPERATIONAL
        </div>
      </header>

      {/* --- 8 REPORTS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* 1. TOTAL NODES (Interactive) */}
        <div onClick={() => setActiveReport('nodes')} className="cursor-pointer">
          <StatCard label="Total Nodes" value={stats.totalUsers} icon={Users} color="text-blue-500" isActive={activeReport === 'nodes'} />
        </div>

        {/* 2. TOTAL AUDITS (Interactive) */}
        <div onClick={() => setActiveReport('audits')} className="cursor-pointer">
          <StatCard label="Total Audits" value={stats.totalAnalyses} icon={Zap} color="text-green-500" isActive={activeReport === 'audits'} />
        </div>

        {/* 3. THREATS BLOCKED (Interactive) */}
        <div onClick={() => setActiveReport('threats')} className="cursor-pointer">
          <StatCard label="Threats Blocked" value={stats.threatsBlocked} icon={ShieldAlert} color="text-rose-500" isActive={activeReport === 'threats'} />
        </div>

        {/* 4. NEURAL LOAD (Interactive) */}
        <div onClick={() => setActiveReport('load')} className="cursor-pointer">
          <StatCard label="Neural Load" value="14.2%" icon={Cpu} color="text-amber-500" isActive={activeReport === 'load'} />
        </div>

        {/* 5. NETWORK TRAFFIC (Wide Widget) */}
        <div className="lg:col-span-2 bg-[#0f172a] p-5 rounded-[2rem] border border-white/5 shadow-xl relative overflow-hidden group">
          <div className="flex items-center gap-2 text-[9px] font-black text-slate-500 uppercase tracking-widest mb-4">
            <Globe size={14} className="text-cyan-400" /> Network Traffic Node
          </div>
          <div className="h-20 flex items-end gap-1 px-2">
             {[30, 60, 45, 90, 50, 70, 40, 85, 60, 45, 70, 30].map((h, i) => (
               <div key={i} className="flex-1 bg-cyan-500/10 border-t border-cyan-500/40 rounded-t-sm" style={{ height: `${h}%` }} />
             ))}
          </div>
        </div>

        {/* 6. DB LATENCY (Circular/Mini Widget) */}
        <div className="bg-[#0f172a] p-5 rounded-[2rem] border border-white/5 shadow-xl flex flex-col items-center justify-center text-center">
          <Server className="text-purple-500 mb-2" size={20} />
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Latency</p>
          <p className="text-xl font-black text-white italic">4ms</p>
          <div className="w-12 h-1 bg-white/5 mt-2 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 w-[70%]" />
          </div>
        </div>

        {/* 7. DATA VAULT (Mini Widget) */}
        <div className="bg-[#0f172a] p-5 rounded-[2rem] border border-white/5 shadow-xl flex flex-col items-center justify-center text-center">
          <Database className="text-indigo-500 mb-2" size={20} />
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Vault Size</p>
          <p className="text-xl font-black text-white italic">4.2 TB</p>
        </div>

        {/* 8. 🔥 DYNAMIC EXPANSION REPORT (The Large One) */}
        <div className="lg:col-span-4 bg-[#0f172a] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4 duration-500">
          <div className="p-6 border-b border-white/5 bg-white/[0.01] flex justify-between items-center">
            <p className="text-[11px] font-black text-white uppercase tracking-widest flex items-center gap-3">
              <Activity size={16} className="text-green-500" /> Deep Forensic Report: <span className="text-green-500">{activeReport}</span>
            </p>
            <span className="text-[8px] font-mono text-slate-600 uppercase italic">Encryption_Active</span>
          </div>

          <div className="p-4">
            {activeReport === 'nodes' && (
              <div className="max-h-60 overflow-y-auto">
                <table className="w-full text-left text-[11px]">
                  <tbody className="divide-y divide-white/[0.02]">
                    {users.map((u, i) => (
                      <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-8 py-4 text-white font-bold uppercase">{u.displayName}</td>
                        <td className="px-8 py-4 text-slate-500 italic lowercase">{u.email}</td>
                        <td className="px-8 py-4 text-right text-green-500 font-black tracking-tighter uppercase">Authorized_Node</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeReport === 'audits' && (
              <div className="p-10 space-y-6">
                 <div className="flex items-end justify-between h-32 gap-3 border-b border-white/5 pb-2">
                   {[40, 70, 45, 90, 65, 80, 55, 95, 30, 85, 50, 60].map((h, i) => (
                     <div key={i} className="flex-1 bg-green-500/20 border-t-2 border-green-500 rounded-t-lg" style={{ height: `${h}%` }} />
                   ))}
                 </div>
                 <p className="text-[10px] text-slate-500 text-center uppercase tracking-[0.3em] font-black">Neural audit frequency detected in current cluster</p>
              </div>
            )}

            {activeReport === 'threats' && (
              <div className="p-6 space-y-4 font-mono text-[10px]">
                 <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl text-rose-500 flex justify-between items-center">
                   <span>[CRITICAL] Synthetic Image Signature Blocked from Node_A1</span>
                   <span className="bg-rose-500 text-white px-2 py-0.5 rounded text-[8px]">SHIELD_ACTIVE</span>
                 </div>
                 <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-slate-400 flex justify-between">
                   <span>[WARN] Unusual API Handshake velocity detected</span>
                   <span>TRACKING...</span>
                 </div>
              </div>
            )}

            {activeReport === 'load' && (
              <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-3">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Logic Processing</p>
                   <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-amber-500 w-[65%] animate-pulse" /></div>
                 </div>
                 <div className="space-y-3">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">VRAM Allocation</p>
                   <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-blue-500 w-[42%]" /></div>
                 </div>
              </div>
            )}
          </div>
        </div>

        {/* 9. TERMINAL LOGS (Bonus) */}
        <div className="lg:col-span-4 bg-black/40 p-4 rounded-3xl border border-white/5 font-mono text-[9px] text-slate-600">
           <p className="text-green-500/60">[{new Date().toLocaleTimeString()}] COMMAND_TERMINAL_READY... ✅</p>
           <p>Listening for incoming forensic node streams...</p>
        </div>

      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color, isActive }) {
  return (
    <div className={cn(
      "bg-[#0f172a] p-6 rounded-[2rem] border transition-all duration-300 hover:border-white/10",
      isActive ? "border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.1)] scale-105" : "border-white/5 shadow-xl"
    )}>
      <Icon className={cn(color, "mb-4")} size={20} />
      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-white mt-1 italic leading-none">{value}</p>
    </div>
  );
}

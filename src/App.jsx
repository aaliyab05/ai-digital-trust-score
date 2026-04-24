import React, { useState, useEffect } from 'react';
import { 
  Shield, ShieldAlert, LogOut, Search, Image as ImageIcon, Video, History 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { cn } from './lib/utils.js';

// Components
import TextAnalyzer from './components/TextAnalyzer.jsx';
import ImageAnalyzer from './components/ImageAnalyzer.jsx';
import VideoAnalyzer from './components/VideoAnalyzer.jsx';
import Dashboard from './components/Dashboard.jsx';
import HistoryView from './components/History.jsx';
import LandingPage from './components/LandingPage.jsx';
import AdminDashboard from './components/AdminDashboard.jsx'; 
import ServicesMenu from './components/ServicesMenu.jsx'; 
import URLScanner from './components/URLScanner.jsx';
import ForensicComparator from './components/ForensicComparator.jsx';

import { fetchUser, saveUser } from './services/apiService.js';

const ADMIN_EMAIL = "aaliyabetgeri3@gmail.com";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('trustscore_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      syncProfile(parsedUser);
      // 🔥 Login hai to 'dashboard' default rakhein
      setActiveTab('dashboard'); 
    } else {
      setLoading(false);
    }
  }, []);

  const syncProfile = async (userData) => {
    try {
      const profile = await fetchUser(userData.uid);
      setUserProfile(profile);
      setLoading(false);
    } catch (error) { 
      setLoading(false); 
    }
  };

  const handleLogin = async (customUser) => {
    const userData = { 
      uid: customUser.email.replace(/[^a-zA-Z0-9]/g, ''), 
      displayName: customUser.name, 
      email: customUser.email, 
      photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${customUser.name}` 
    };
    setUser(userData);
    localStorage.setItem('trustscore_user', JSON.stringify(userData));
    await syncProfile(userData);
    
    // 🔥 CHANGE: Redirect to dashboard immediately after login
    setActiveTab('dashboard'); 
    toast.success('Access Granted. Neural Engine Sync Complete.');
  };

  if (loading) return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center font-black text-green-500 italic animate-pulse tracking-widest text-xs uppercase">
      Initialising_Trust_Core...
    </div>
  );

  // 🔥 CRITICAL: If no user, only show LandingPage.
  if (!user) return (
    <>
      <Toaster position="top-right" theme="dark" />
      <LandingPage onLogin={handleLogin} />
    </>
  );

  const isAdmin = user.email === ADMIN_EMAIL;

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <Toaster position="top-right" theme="dark" />

      {/* --- ENTERPRISE NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full h-20 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 z-[100] px-10 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('dashboard')}>
            <Shield className="text-green-500 w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span className="font-black text-xl italic tracking-tighter uppercase">TrustScore</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className={cn("text-[10px] font-black uppercase tracking-widest transition-all", 
              (activeTab === 'dashboard' || activeTab === 'home') ? "text-green-500 underline underline-offset-8" : "text-slate-500 hover:text-white")}
            >
              Home
            </button>
            <ServicesMenu setActiveTab={setActiveTab} /> 
            <button 
              onClick={() => setActiveTab('history')} 
              className={cn("text-[10px] font-black uppercase tracking-widest transition-all", 
              activeTab === 'history' ? "text-green-500 underline underline-offset-8" : "text-slate-500 hover:text-white")}
            >
              Evidence Vault
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {isAdmin && (
            <button 
              onClick={() => setActiveTab('admin')} 
              className="text-emerald-500 text-[10px] font-black uppercase border border-emerald-500/20 px-3 py-1.5 rounded-md bg-emerald-500/5 hover:bg-emerald-500/10 transition-all mr-2"
            >
              Admin Panel
            </button>
          )}
          
          <div className="relative group">
            <div className="cursor-pointer p-0.5 rounded-full hover:ring-2 hover:ring-green-500/50 transition-all">
              <img src={user.photoURL} alt="User" className="w-10 h-10 rounded-full ring-2 ring-green-500/20" />
            </div>

            <div className="absolute right-0 mt-3 w-64 bg-[#0f172a] border border-white/10 rounded-[1.5rem] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[200] p-6 overflow-hidden">
               <div className="space-y-5">
                  <div className="border-b border-white/5 pb-4">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 italic">Identity Verified</p>
                    <p className="text-sm font-black text-white truncate">{user.displayName}</p>
                    <p className="text-[10px] text-slate-500 truncate lowercase mt-0.5 italic">{user.email}</p>
                  </div>

                  <button 
                    onClick={() => {setUser(null); localStorage.removeItem('trustscore_user'); setActiveTab('home');}} 
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 text-rose-500 transition-all group/logout"
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest">Logout Node</span>
                    <LogOut size={14} className="group-hover/logout:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>
          </div>
        </div>
      </nav>

      {/* --- MAIN RENDER LOGIC --- */}
      <main className="pt-24 px-10 pb-20 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab} 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -10 }} 
            transition={{ duration: 0.3 }}
          >
            {/* 🔥 MODIFIED: Render Dashboard for both 'home' and 'dashboard' once logged in */}
            {(activeTab === 'home' || activeTab === 'dashboard') && <Dashboard user={user} userProfile={userProfile} setActiveTab={setActiveTab} />}
            
            {activeTab === 'image' && <ImageAnalyzer user={user} />}
            {activeTab === 'video' && <VideoAnalyzer user={user} type="video" />}
            {activeTab === 'doc' && <ImageAnalyzer user={user} type="doc" />} 
            {activeTab === 'audio' && <VideoAnalyzer user={user} type="audio" />} 
            {activeTab === 'liveness' && <VideoAnalyzer user={user} type="live" />} 
            {activeTab === 'history' && <HistoryView user={user} />}
            {activeTab === 'url_scan' && <URLScanner user={user} />}
            {activeTab === 'compare' && <ForensicComparator user={user} />}
            {activeTab === 'text' && <TextAnalyzer user={user} />}

            {activeTab === 'admin' && (
              isAdmin ? <AdminDashboard user={user} /> : (
                <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
                   <ShieldAlert size={60} className="text-rose-500 animate-bounce" />
                   <h2 className="text-2xl font-black text-white uppercase italic">Access Denied</h2>
                   <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Unauthorized Terminal Access Detected</p>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
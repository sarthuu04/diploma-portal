import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Trophy, BookOpen, Clock, BarChart3, GraduationCap, LogOut, RefreshCw, MapPin, Trash2 } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) { navigate('/login'); return; }

      const res = await axios.get('http://localhost:5000/api/auth/profile', {
        headers: { 'x-auth-token': token }
      });
      
      // DEBUGIN STEP: Is line ko Browser Console (F12) mein check karein
      console.log("DASHBOARD DATA:", res.data);
      setUserData(res.data);
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    // Always fetch fresh profile when Dashboard mounts
    // Or immediately refetch if coming directly from a test
    if (location?.state?.fromTest) {
      console.log("Coming from test, immediately refetching...");
      fetchProfile();
    } else {
      fetchProfile();
    }
  }, []);

  // If navigation state has updated scores, apply them as immediate feedback
  useEffect(() => {
    if (location?.state?.updatedScores) {
      console.log("Navigation state received with scores:", location.state.updatedScores);
      // Show scores immediately while we refetch in background
      setUserData(prev => ({ 
        ...prev, 
        scores: location.state.updatedScores 
      }));
    }
  }, [location?.state?.updatedScores]);

  // DATA PROCESSING
  // Agar userData.scores nahi hai toh empty array use karo
  const scores = userData?.scores || [];
  const shortlisted = userData?.shortlistedColleges || [];
  
  const avg = scores.length > 0 
    ? (scores.reduce((acc, curr) => acc + Number(curr.score), 0) / scores.length).toFixed(1)
    : "0.0";

  if (loading) return <div className="h-screen flex items-center justify-center font-bold italic">Checking Database...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-200"><User size={32} /></div>
            <div>
              <h1 className="text-2xl font-black text-slate-800">Namaste, {userData?.name || 'Student'}!</h1>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Dashboard Overview</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchProfile} className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all font-bold flex items-center gap-2">
              <RefreshCw size={20} /> <span className="hidden md:block">REFRESH</span>
            </button>
            <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-all font-bold flex items-center gap-2">
              <LogOut size={20} /> <span className="hidden md:block">LOGOUT</span>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 text-center shadow-sm">
            <Trophy className="mx-auto mb-2 text-yellow-500" size={30} />
            <p className="text-slate-400 text-[10px] font-black uppercase mb-1">Tests Given</p>
            <h2 className="text-5xl font-black text-slate-800">{scores.length}</h2>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 text-center shadow-sm">
            <BarChart3 className="mx-auto mb-2 text-green-500" size={30} />
            <p className="text-slate-400 text-[10px] font-black uppercase mb-1">Average Score</p>
            <h2 className="text-5xl font-black text-blue-600">{avg}</h2>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 text-center shadow-sm">
            <GraduationCap className="mx-auto mb-2 text-blue-500" size={30} />
            <p className="text-slate-400 text-[10px] font-black uppercase mb-1">Shortlisted</p>
            <h2 className="text-5xl font-black text-slate-800">{shortlisted.length}</h2>
          </div>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6">
             <h3 className="font-black text-lg mb-6 flex items-center gap-2 text-slate-700 underline decoration-blue-500 decoration-4"><Clock /> Recent Results</h3>
             <div className="space-y-3">
               {scores.length > 0 ? [...scores].reverse().map((s, idx) => (
                 <div key={idx} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="font-bold text-slate-600">{s.subject}</span>
                    <span className="font-black text-blue-600">{s.score} / {s.total}</span>
                 </div>
               )) : (
                 <div className="text-center py-10 opacity-40 italic">Data is not reaching frontend. Check backend.</div>
               )}
             </div>
          </div>

          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6">
             <h3 className="font-black text-lg mb-6 flex items-center gap-2 text-blue-600 underline decoration-blue-100 decoration-4"><GraduationCap /> Colleges Saved</h3>
             <div className="space-y-3">
               {shortlisted.length > 0 ? shortlisted.map((c, idx) => (
                 <div key={idx} className="flex justify-between items-center p-4 border border-slate-50 rounded-2xl shadow-sm">
                    <span className="font-bold text-slate-600">{c.name}</span>
                    <MapPin className="text-red-400" size={16} />
                 </div>
               )) : <div className="text-center py-10 opacity-40">No colleges saved.</div>}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
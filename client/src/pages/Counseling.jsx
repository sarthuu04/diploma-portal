import React, { useState } from 'react';
import axios from 'axios';
import { GraduationCap, MapPin, Percent, Building2, BookOpen, Search, Heart } from 'lucide-react';

const Counseling = () => {
  const [percentage, setPercentage] = useState('');
  const [district, setDistrict] = useState('All');
  const [branch, setBranch] = useState('All');
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Prediction logic
  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/colleges/predict?percentage=${percentage}&district=${district}&branch=${branch}`);
      setColleges(res.data);
    } catch (err) {
      console.error("Prediction failed", err);
      alert("Prediction failed. Check server connection.");
    } finally {
      setLoading(false);
    }
  };

  // 2. Shortlist Toggle Logic 🔥
  const toggleShortlist = async (collegeId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Bhai, pehle Login toh kar lo! Tabhi shortlist save hogi.");
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/user/shortlist', 
        { collegeId }, 
        { headers: { 'x-auth-token': token } }
      );
      alert(res.data.message); // "Added to shortlist" or "Removed"
    } catch (err) {
      console.error("Shortlist error", err);
      alert("Shortlist update nahi ho payi.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-slate-800 mb-4">Maharashtra B.Tech Predictor 🎓</h1>
          <p className="text-slate-500 font-medium">Apne percentage aur pasandida branch select karein.</p>
        </div>

        {/* Prediction Form */}
        <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-blue-100 border border-slate-100 mb-12">
          <form onSubmit={handlePredict} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2 uppercase">Percentage (%)</label>
              <div className="relative">
                <Percent className="absolute left-4 top-3.5 text-slate-400" size={20} />
                <input 
                  type="number" step="0.01" required placeholder="E.g. 92.50"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-bold"
                  value={percentage} onChange={(e) => setPercentage(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2 uppercase">District</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-bold"
                value={district} onChange={(e) => setDistrict(e.target.value)}
              >
                <option value="All">All Districts</option>
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Kolhapur">Kolhapur</option>
                <option value="Sangli">Sangli</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2 uppercase">Branch</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-bold text-blue-600"
                value={branch} onChange={(e) => setBranch(e.target.value)}
              >
                <option value="All">All Branches</option>
                <option value="Computer Engineering">Computer Engineering</option>
                <option value="Information Technology">IT</option>
                <option value="Mechanical Engineering">Mechanical</option>
                <option value="Civil Engineering">Civil</option>
              </select>
            </div>

            <button type="submit" className="bg-blue-600 text-white h-[52px] rounded-2xl font-black hover:bg-blue-700 transition shadow-lg shadow-blue-200 uppercase tracking-wider">
              Find Colleges
            </button>
          </form>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {loading ? (
            <div className="text-center py-10">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
               <p className="font-bold text-blue-600 text-xl">Analyzing cut-off trends...</p>
            </div>
          ) : colleges.length > 0 ? (
            colleges.map((col, index) => (
              <div key={index} className="bg-white p-6 rounded-[2rem] border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 hover:shadow-2xl transition-all duration-300 group">
                <div className="flex items-center gap-5">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Building2 size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-800 leading-tight">{col.name}</h3>
                    <div className="flex flex-wrap gap-4 mt-2 text-slate-400 font-bold text-sm">
                      <span className="flex items-center gap-1 bg-slate-50 px-3 py-1 rounded-full"><MapPin size={14}/> {col.city}</span>
                      <span className="flex items-center gap-1 bg-blue-50 text-blue-600 px-3 py-1 rounded-full"><BookOpen size={14}/> {col.branch}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="text-center md:text-right min-w-[100px]">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Package</p>
                    <p className="text-xl font-black text-green-600">{col.placement} LPA</p>
                  </div>
                  
                  <div className={`px-6 py-3 rounded-2xl font-black text-sm shadow-sm ${
                    col.chance === 'High' ? 'bg-green-100 text-green-700' : 
                    col.chance === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-50 text-red-500'
                  }`}>
                    {col.chance} Chance
                  </div>

                  {/* ❤️ Shortlist Button */}
                  <button 
                    onClick={() => toggleShortlist(col._id)}
                    className="p-3 rounded-full hover:bg-red-50 text-slate-300 hover:text-red-500 transition-all active:scale-90"
                    title="Add to Shortlist"
                  >
                    <Heart size={28} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-[3rem] border-2 border-dashed border-slate-200">
              <Search className="text-slate-300 mx-auto mb-4" size={40} />
              <p className="text-slate-400 font-bold text-lg">Predictor start karne ke liye button dabayein!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Counseling;
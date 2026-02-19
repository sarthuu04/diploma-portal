import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, GraduationCap, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Backend ko request bhejna
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // 2. Token aur User info save karna (LocalStorage)
      // Note: Backend response mein res.data.user.name hona chahiye
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userName', res.data.user.name);
      
      // 3. Success! Dashboard ya Home par bhej dena
      navigate('/dashboard'); 
    } catch (err) {
      // Error handling: Agar backend se message hai toh wo dikhao, nahi toh default
      setError(err.response?.data?.message || "Login failed! Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl shadow-blue-100 border border-slate-100 p-8 md:p-10">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
            <GraduationCap className="text-white w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
          <p className="text-slate-500 mt-2 font-medium">Login to access your premium MCQs</p>
          
          {/* Error Alert */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-xl animate-pulse">
              {error}
            </div>
          )}
        </div>

        {/* Login Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                required
                placeholder="sarthak@example.com" 
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div className="text-right">
            <button type="button" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition">
              Forgot Password?
            </button>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin text-white" />
            ) : (
              <>Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" /></>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center mt-8 text-slate-600 font-medium">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 font-black hover:underline decoration-2">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
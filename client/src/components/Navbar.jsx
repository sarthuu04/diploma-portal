import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogIn, Menu, User, LogOut, GraduationCap, MessageSquare } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  
  // Check karo ki user logged in hai ya nahi
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-100 sticky top-0 z-50">
      
      {/* 1. LOGO SECTION */}
      <Link to="/" className="flex items-center gap-2 cursor-pointer">
        <div className="bg-blue-600 p-2 rounded-lg">
          <BookOpen className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold text-slate-800 tracking-tight">
          Diploma<span className="text-blue-600">Pro</span>
        </span>
      </Link>

      {/* 2. DESKTOP NAVIGATION LINKS */}
      <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
        <Link to="/" className="hover:text-blue-600 transition">Home</Link>
        <Link to="/mcqs" className="hover:text-blue-600 transition">MCQ Tests</Link>
        
        {/* Naya College Predictor Link 🔥 */}
        <Link to="/counseling" className="flex items-center gap-1 text-blue-600 font-bold hover:text-blue-800 transition">
          <GraduationCap size={18} />
          College Predictor
        </Link>

        {/* Dashboard link sirf tab dikhega jab login ho */}
        {token && <Link to="/dashboard" className="hover:text-blue-600 transition">My Dashboard</Link>}

        {/* ✅ Corrected: Added Contact Us link for the separate page */}
        <Link to="/contact" className="hover:text-blue-600 transition flex items-center gap-1">
          <MessageSquare size={18} />
          Contact Us
        </Link>
      </div>

      {/* 3. ACTION BUTTONS */}
      <div className="flex items-center gap-4">
        {!token ? (
          <>
            <Link 
              to="/login" 
              className="text-slate-600 font-medium hover:text-blue-600 hidden sm:block"
            >
              Login
            </Link>

            <Link 
              to="/signup" 
              className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition flex items-center gap-2 shadow-lg shadow-blue-200"
            >
              Get Started <LogIn className="w-4 h-4" />
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
              <User className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-slate-700">{userName || 'Student'}</span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-600 transition p-2"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-slate-600 cursor-pointer">
          <Menu className="w-6 h-6" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Subjects from './components/Subjects';
import Chatbot from './components/Chatbot'; 

// Pages
import Login from './pages/Login'; 
import Signup from './pages/Signup';
import McqTest from './pages/McqTest';
import Dashboard from './pages/Dashboard';
import Counseling from './pages/Counseling';
import ContactPage from './pages/ContactPage'; // ✅ Added this import

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col relative">
        <Navbar />
        
        <div className="flex-grow">
          <Routes>
            {/* 1. Landing Page (Sirf Hero + Subjects) */}
            <Route path="/" element={
              <>
                <Hero />
                <Subjects />
              </>
            } />

            {/* 2. Dedicated Contact Page ✅ Added Route */}
            <Route path="/contact" element={<ContactPage />} />

            {/* 3. Authentication Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* 4. Student Features */}
            <Route path="/mcqs" element={<McqTest />} />
            <Route path="/dashboard" element={<Dashboard />} />
            
            {/* 5. College Predictor & Counseling 🔥 */}
            <Route path="/counseling" element={<Counseling />} /> 
            
          </Routes>
        </div>
        
        <Chatbot />

        <footer className="py-10 text-center text-slate-400 text-sm border-t mt-auto bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <p className="font-medium">© 2026 DiplomaPro. Built with ❤️ for Final Year Students.</p>
            <div className="flex justify-center gap-6 mt-2 text-[12px] uppercase tracking-widest font-bold">
              <a href="#" className="hover:text-blue-600 transition">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600 transition">Terms of Service</a>
              {/* ✅ Footer link ab dedicated page par le jayega */}
              <a href="/contact" className="hover:text-blue-600 transition text-blue-500">Contact Us</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
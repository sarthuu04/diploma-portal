import React from 'react';
import { CheckCircle, Star, GraduationCap, Award, TrendingUp } from 'lucide-react';

const Hero = () => {
  return (
    <div id="home" className="relative bg-white pt-16 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side: Content */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Star className="w-4 h-4 fill-blue-700" /> Trusted by 10,000+ Diploma Students
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Stop Guessing. <br />
            <span className="text-blue-600">Start Scoring</span> 90%+ in Diploma Exams.
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-xl">
            Exam-oriented MCQs, simplified notes, and model answers created by toppers. Specifically designed for final year CS & IT students.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-200 transition">
              Start Free MCQ Test
            </button>
            {/* Added Link to Contact Section */}
            <a href="/Pages/ContactPage.jsx" className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition text-center">
              Contact Support
            </a>
          </div>

          <div className="mt-8 flex items-center gap-6 justify-center md:justify-start text-slate-500 font-medium text-sm">
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> Latest MSBTE Syllabus</span>
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> MCQ-Based Pattern</span>
          </div>
        </div>

        {/* Right Side: Stylish Result Card */}
        <div className="flex-1 relative w-full max-w-md">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-50"></div>

          <div className="bg-slate-900 rounded-[2.5rem] p-4 rotate-2 shadow-2xl relative transition-transform hover:rotate-0 duration-500">
            <div className="bg-white rounded-[2rem] p-8 -rotate-2 border border-slate-100 shadow-inner flex flex-col items-center">
                <div className="bg-green-100 p-3 rounded-2xl mb-4">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                
                <p className="text-blue-600 font-black tracking-widest mb-1 text-xs uppercase">Founder's Result</p>
                <h3 className="text-4xl font-black text-slate-800 mb-1">92.56%</h3>
                <p className="text-slate-400 text-xs font-bold mb-6">MSBTE FINAL YEAR • 2024</p>
                
                <div className="grid grid-cols-2 gap-4 w-full mb-6">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Total Marks</p>
                    <p className="text-lg font-bold text-slate-700">707/750</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Class</p>
                    <p className="text-lg font-bold text-green-600 italic">Distinction</p>
                  </div>
                </div>

                <div className="w-full space-y-3">
                  <div className="flex items-center justify-between text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-500 flex items-center gap-2"><GraduationCap size={16}/> Programme</span>
                    <span className="font-bold text-slate-700">Information Tech.</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-2"><TrendingUp size={16}/> Top Score</span>
                    <span className="font-bold text-slate-700">MAD: 91/100</span>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full text-[10px] font-bold">
                  <CheckCircle size={12} className="text-green-400" /> VERIFIED MSBTE MARKSHEET
                </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 animate-bounce delay-1000 hidden md:block">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 w-2 h-8 rounded-full"></div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Sem-VI Result</p>
                <p className="text-lg font-black text-slate-800">94.27%</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin } from 'lucide-react';
// ✅ Import the photo from assets
import CEOPhoto from '../assets/CEO.jpeg'; 

const Contact = () => {
  return (
    // Padding reduced to py-6 (top & bottom) to avoid unnecessary scrolling
    <section id="contact" className="py-6 bg-slate-50 flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          {/* Left Side: Info & CEO Profile */}
          <div className="space-y-4">
            {/* ⭐ CEO Profile Card ⭐ */}
            <div className="flex items-center gap-4 p-1">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25"></div>
                <img 
                  src={CEOPhoto} 
                  alt="Sarthak Pujari" 
                  className="relative w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-xl"
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white shadow-sm"></div>
              </div>
              <div>
                <h4 className="text-xl font-black text-slate-900 leading-tight">Sarthak Pujari</h4>
                <p className="text-blue-600 font-bold text-xs uppercase tracking-widest">Founder & CEO</p>
                <a 
                  href="https://www.linkedin.com/in/sarthakpujari1831/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-blue-700 text-[10px] font-bold transition"
                >
                  <Linkedin size={12} /> View LinkedIn
                </a>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
              <MessageSquare className="w-3.5 h-3.5" /> Get In Touch
            </div>
            
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">
              Have Doubts? <br />
              <span className="text-blue-600">We're Here to Help.</span>
            </h2>
            
            <p className="text-sm text-slate-600 max-w-sm">
              Whether you need help with material or support, our team is just a message away.
            </p>

            <div className="space-y-3">
              {/* Email Link */}
              <div className="flex items-center gap-3 group">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 text-blue-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Us</p>
                  <a href="mailto:sarthakpujari1831@gmail.com" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">
                    sarthakpujari1831@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone Link */}
              <div className="flex items-center gap-3 group">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 text-green-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Call / WhatsApp</p>
                  <a href="tel:+918329796735" className="text-sm font-bold text-slate-700 hover:text-green-600 transition-colors">
                    +91 8329796735
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form Card */}
          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl shadow-slate-200 border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Send us a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input type="text" placeholder="Sarthak Pujari" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input type="email" placeholder="name@email.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer">
                  <option>General Inquiry</option>
                  <option>Study Material Doubt</option>
                  <option>Technical Issue</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
                <textarea rows="3" placeholder="How can we help you?" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"></textarea>
              </div>

              <button className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-lg group text-sm">
                Send Message 
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
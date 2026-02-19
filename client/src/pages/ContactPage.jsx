import React from 'react';
import Contact from '../components/Contact'; // Import your existing component

const ContactPage = () => {
  return (
    <div className="pt-20 min-h-screen bg-slate-50">
      {/* This wraps your component to give it enough space from the Navbar */}
      <div className="animate-fade-in">
        <Contact />
      </div>
    </div>
  );
};

export default ContactPage;
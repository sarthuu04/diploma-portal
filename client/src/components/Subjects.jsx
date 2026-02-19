import React from 'react';
import { Book, Layout, Code, ShieldCheck } from 'lucide-react';

const subjects = [
  {
    name: "Operating Systems",
    code: "OSY",
    icon: <Layout className="w-8 h-8 text-blue-600" />,
    mcqs: "500+",
    color: "bg-blue-50"
  },
  {
    name: "Java Programming",
    code: "JPR",
    icon: <Code className="w-8 h-8 text-orange-600" />,
    mcqs: "800+",
    color: "bg-orange-50"
  },
  {
    name: "Software Engineering",
    code: "SEN",
    icon: <Book className="w-8 h-8 text-green-600" />,
    mcqs: "400+",
    color: "bg-green-50"
  },
  {
    name: "Cyber Security",
    code: "PIS",
    icon: <ShieldCheck className="w-8 h-8 text-purple-600" />,
    mcqs: "600+",
    color: "bg-purple-50"
  }
];

const Subjects = () => {
  return (
    <section id="subjects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Popular Diploma Subjects
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Select a subject to start practicing MCQs or download exam-ready notes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {subjects.map((sub, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer group">
              <div className={`${sub.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition`}>
                {sub.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{sub.name}</h3>
              <p className="text-slate-500 text-sm mb-4">Subject Code: {sub.code}</p>
              <div className="flex justify-between items-center border-t pt-4">
                <span className="text-blue-600 font-semibold text-sm">{sub.mcqs} MCQs</span>
                <span className="text-slate-400 text-sm hover:text-blue-600 font-medium">View Notes →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subjects;
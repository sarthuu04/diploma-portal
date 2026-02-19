import React, { useState, useEffect, useRef } from 'react';
import { Timer, Trophy, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const McqTest = () => {
  const questions = [
    { id: 1, question: "Which of the following contains both date and time?", options: ["Java.io.date", "Java.sql.date", "Java.util.date", "Java.util.dateTime"], correct: 2 },
    { id: 2, question: "Which of the following is advantage of using JDBC connection pool?", options: ["Slow performance", "Using more memory", "Using less memory", "Better performance"], correct: 3 },
    { id: 3, question: "Which of the following is advantage of using PreparedStatement in Java?", options: ["Slow performance", "Encourages SQL injection", "Prevents SQL injection", "More memory usage"], correct: 2 },
    { id: 4, question: "Which one of the following contains date information?", options: ["Java.sql.TimeStamp", "Java.sql.Time", "java.io.Time", "java.io.TimeStamp"], correct: 0 },
    { id: 5, question: "What does setAutoCommit(false) do?", options: ["commits transaction after each query", "explicitly commits transaction", "does not commit automatically", "never commits transaction"], correct: 2 },
    { id: 6, question: "Which of the following is used to call stored procedure?", options: ["Statement", "PreparedStatement", "CallableStatment", "CalledStatement"], correct: 2 },
    { id: 7, question: "Which of the following is used to limit the number of rows returned?", options: ["setMaxRows(int i)", "setMinRows(int i)", "getMaxrows(int i)", "getMinRows(int i)"], correct: 0 },
    { id: 8, question: "Which of the following is method of JDBC batch process?", options: ["setBatch()", "deleteBatch()", "removeBatch()", "addBatch()"], correct: 3 },
    { id: 9, question: "Which of the following is used to rollback a JDBC transaction?", options: ["rollback()", "rollforward()", "deleteTransaction()", "RemoveTransaction()"], correct: 0 },
    { id: 10, question: "Which of the following is not a JDBC connection isolation level?", options: ["TRANSACTION_NONE", "TRANSACTION_READ_COMMITTED", "TRANSACTION_REPEATABLE_READ", "TRANSACTION_NONREPEATABLE_READ"], correct: 3 }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [saving, setSaving] = useState(false);
  const [savedScores, setSavedScores] = useState(null);
  const navigate = useNavigate();
  const scoresRef = useRef(null);

  // Timer logic
  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [timeLeft, isSubmitted]);

  const handleOptionClick = (optionIndex) => {
    setSelectedOptions({ ...selectedOptions, [currentQuestion]: optionIndex });
  };

  const handleSubmit = async () => {
    let finalScore = 0;
    questions.forEach((q, index) => {
      if (selectedOptions[index] === q.correct) finalScore++;
    });
    
    setScore(finalScore);
    setSaving(true);

    try {
      const token = localStorage.getItem('token');
      if (token) {
        // Send data to backend and capture returned scores
        const res = await axios.post('http://localhost:5000/api/scores/save', {
          subject: "Advanced Java - JDBC (Unit 1)",
          score: finalScore,
          total: questions.length
        }, {
          headers: { 'x-auth-token': token }
        });
        console.log("Server response:", res.data);
        scoresRef.current = res?.data?.allScores || null;
        setSavedScores(res?.data?.allScores || null);
        console.log("Saved scores set to:", res?.data?.allScores);
      }
      // Show result screen only after saving or if no token
      setIsSubmitted(true);
    } catch (err) {
      console.error("Error saving score:", err);
      alert("Score save nahi ho paya, par aapka result niche hai.");
      setIsSubmitted(true);
    } finally {
      setSaving(false);
    }
  };

  // Result Screen UI
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl text-center max-w-lg w-full border border-slate-100">
          <div className="bg-yellow-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-yellow-600" />
          </div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">Quiz Finished!</h2>
          <p className="text-slate-500 mb-8 font-medium">Shabaash! Aapne test complete kar liya hai.</p>
          
          <div className="bg-blue-600 p-8 rounded-[2rem] mb-8 shadow-lg shadow-blue-200">
            <p className="text-blue-100 text-sm font-bold uppercase tracking-widest mb-2">Your Final Score</p>
            <h4 className="text-6xl font-black text-white">{score} <span className="text-2xl text-blue-300">/ {questions.length}</span></h4>
          </div>

          <button 
            onClick={() => {
              console.log("Navigating to dashboard. Ref contains:", scoresRef.current);
              navigate('/dashboard', { state: { fromTest: true, updatedScores: scoresRef.current } });
            }}
            className="w-full bg-slate-900 hover:bg-black text-white py-5 rounded-2xl font-bold transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-slate-200"
          >
            Go to My Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Quiz UI
  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Header */}
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-6 flex justify-between items-center border border-slate-100">
          <div>
            <h2 className="text-xl font-black text-slate-800">Advanced Java</h2>
            <p className="text-slate-400 text-sm font-bold">JDBC Unit 1 • Question {currentQuestion + 1} of {questions.length}</p>
          </div>
          <div className="bg-blue-50 text-blue-700 px-6 py-3 rounded-2xl font-black flex items-center gap-2 border border-blue-100">
            <Timer className="w-5 h-5" />
            <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
                <div 
                    className="h-full bg-blue-600 transition-all duration-500" 
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
            </div>

          <div className="mb-10 pt-4">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                {questions[currentQuestion].question}
            </h3>
          </div>

          <div className="grid gap-4">
            {questions[currentQuestion].options.map((option, index) => (
              <button 
                key={index} 
                onClick={() => handleOptionClick(index)}
                className={`w-full text-left p-6 rounded-2xl border-2 font-bold transition-all duration-200 flex items-center justify-between
                  ${selectedOptions[currentQuestion] === index 
                    ? 'border-blue-600 bg-blue-50 text-blue-800 shadow-md shadow-blue-50' 
                    : 'border-slate-50 bg-slate-50 text-slate-600 hover:border-slate-200 hover:bg-slate-100'}`}
              >
                <span>{option}</span>
                {selectedOptions[currentQuestion] === index && (
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                )}
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12 pt-8 border-t border-slate-50">
            <button 
                disabled={currentQuestion === 0} 
                onClick={() => setCurrentQuestion(currentQuestion - 1)} 
                className="flex items-center gap-2 px-6 py-3 font-bold text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} /> Previous
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button 
                onClick={handleSubmit} 
                disabled={saving}
                className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-green-100 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                {saving ? (
                    <><Loader2 className="animate-spin" /> SAVING...</>
                ) : (
                    "FINISH TEST"
                )}
              </button>
            ) : (
              <button 
                onClick={() => setCurrentQuestion(currentQuestion + 1)} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-blue-100 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                NEXT <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default McqTest;
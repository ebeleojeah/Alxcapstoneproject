import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const InterestSelection = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);
  
  const topics = [
    // Aesthetics & Plastic Surgery
    "Rhinoplasty", "Botox & Fillers", "Liposuction", "Facial Rejuvenation", "Breast Augmentation", "Medical Grade Skincare",
    // Mental & Brain
    "Mental Health", "Cognitive Performance", "Sleep Hygiene", "Stress Management", "ADHD Management", "Neuroplasticity",
    // Clinical & General Health
    "Hormonal Health", "Maternal Care", "Cardiology", "Metabolic Health", "Longevity Science", "Immunology", "Postpartum Recovery", "Fertility",
    // Wellness & Lifestyle
    "Biohacking", "Clinical Nutrition", "Gut Microbiome", "Sports Medicine", "Yoga & Mobility", "Weight Management",
    // Tech & Modern Care
    "Telemedicine", "Wearable Data", "Genetic Testing", "Cryotherapy", "IV Therapy", "Holistic Integration"
  ];

  const toggleTopic = (topic) => {
    if (selected.includes(topic)) setSelected(selected.filter(t => t !== topic));
    else setSelected([...selected, topic]);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 lg:p-24 flex flex-col items-center justify-center font-sans">
      <div className="max-w-5xl w-full text-center space-y-10">
        
        <div className="space-y-4">
          <div className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-[0.2em]">
            Step 03: The Algorithm
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter">What matters to you?</h2>
          <p className="text-gray-500 font-medium max-w-xl mx-auto text-sm md:text-base">
            Select 3 or more. We'll use your IP to find world-class <span className="text-indigo-600 font-bold">Xynth Guardians</span> in your region who specialize in these sectors.
          </p>
        </div>

        {/* Scrollable grid for better UX on smaller screens */}
        <div className="flex flex-wrap justify-center gap-3 max-h-[50vh] overflow-y-auto p-4 bg-white/50 rounded-[3rem] border border-slate-200 shadow-inner">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => toggleTopic(topic)}
              className={`px-6 py-3 rounded-2xl font-black uppercase text-[9px] md:text-[10px] tracking-widest border-2 transition-all duration-300
                ${selected.includes(topic) 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg scale-105' 
                  : 'bg-white border-slate-100 text-gray-500 hover:border-indigo-300 hover:text-indigo-600'}`}
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="pt-6">
          <button 
            onClick={() => navigate('/pulse')} 
            disabled={selected.length < 3}
            className={`group relative px-16 py-6 rounded-[2.5rem] font-black uppercase text-[11px] tracking-[0.4em] transition-all
              ${selected.length >= 3 
                ? 'bg-gray-900 text-white shadow-2xl hover:bg-indigo-600 active:scale-95' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-50'}`}
          >
            {selected.length >= 3 ? 'Customize My Feed' : `Select ${3 - selected.length} More`}
            <div className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 ${selected.length < 3 ? 'hidden' : ''}`}></span>
              <span className={`relative inline-flex rounded-full h-4 w-4 bg-indigo-500 text-[8px] items-center justify-center text-white ${selected.length < 3 ? 'hidden' : ''}`}>
                {selected.length}
              </span>
            </div>
          </button>
        </div>

      </div>
    </div>
  );
};

export default InterestSelection;
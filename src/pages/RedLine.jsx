import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RedLine = () => {
  const navigate = useNavigate();
  const [isFlipped, setIsFlipped] = useState(false);
  const [country, setCountry] = useState('');
  const [mood, setMood] = useState(null);
  const [sessionActive, setSessionActive] = useState(false);
  const [timer, setTimer] = useState(8);

  const countries = [
    { continent: "Africa", names: ["Ghana", "Nigeria", "South Africa", "Kenya", "Egypt"] },
    { continent: "Americas", names: ["USA", "Canada", "Brazil", "Mexico", "Argentina"] },
    { continent: "Europe", names: ["UK", "Germany", "France", "Italy", "Spain"] },
    { continent: "Asia/Oceania", names: ["Australia", "India", "Japan", "Singapore", "UAE"] }
  ];

  const moods = [
    { id: 'panicked', label: 'Panicked', icon: '🌪️' },
    { id: 'confused', label: 'Confused', icon: '❓' },
    { id: 'privacy', label: 'Privacy', icon: '🔒' },
    { id: 'urgent', label: 'Urgent', icon: '🚨' }
  ];

  const triggerConnection = () => {
    if (country && mood) {
      setIsFlipped(true);
    } else {
      alert("Please select location and state.");
    }
  };

  useEffect(() => {
    let interval = null;
    if (isFlipped && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setSessionActive(true);
    }
    return () => clearInterval(interval);
  }, [isFlipped, timer]);

  return (
    <div className="fixed inset-0 z-[1000] bg-slate-900 flex items-center justify-center p-4 perspective-1000">
      
      {/* BACKGROUND DECORATION */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-600 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative w-full max-w-md h-[560px] preserve-3d transition-transform duration-1000" 
           style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
        
        {/* FRONT SIDE: SELECTION */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-[2.5rem] p-8 shadow-2xl flex flex-col border border-white/20">
          <div className="mb-6">
            <h1 className="text-3xl font-black uppercase tracking-tighter text-gray-900 leading-none">The Red Line</h1>
            <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest mt-1.5">Emergency Clinical Protocol</p>
          </div>

          <div className="space-y-6 flex-grow">
            {/* Country Dropdown */}
            <div>
              <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest block mb-2">1. Select Location</label>
              <select 
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold text-sm text-gray-700 focus:border-rose-500 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Choose your region...</option>
                {countries.map((group) => (
                  <optgroup key={group.continent} label={group.continent} className="font-black uppercase text-[9px]">
                    {group.names.map(c => <option key={c} value={c}>{c}</option>)}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Mood Grid - SMALLER ICONS */}
            <div>
              <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest block mb-2">2. Current State</label>
              <div className="grid grid-cols-2 gap-2.5">
                {moods.map((m) => (
                  <button 
                    key={m.id} 
                    onClick={() => setMood(m)}
                    className={`p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${mood?.id === m.id ? 'border-rose-500 bg-rose-50' : 'border-slate-50 bg-slate-50 hover:border-slate-200'}`}
                  >
                    <span className="text-xl">{m.icon}</span>
                    <span className="text-[10px] font-black uppercase tracking-tight text-gray-900">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button 
              onClick={triggerConnection}
              className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-rose-600 transition-all active:scale-95 shadow-lg"
            >
              Initiate Secure Link
            </button>
            <button onClick={() => navigate('/')} className="w-full mt-4 text-[9px] font-black text-gray-300 uppercase hover:text-gray-600 tracking-widest transition-colors">Cancel Protocol</button>
          </div>
        </div>

        {/* BACK SIDE: BREATH & SESSION */}
        <div className="absolute inset-0 backface-hidden bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl flex flex-col items-center justify-center border border-white/10"
             style={{ transform: 'rotateY(180deg)' }}>
          
          {!sessionActive ? (
            <div className="text-center animate-in fade-in duration-1000">
              <div className="w-40 h-40 rounded-full border-4 border-white/5 flex items-center justify-center mx-auto mb-8 relative">
                <div className="absolute inset-0 bg-rose-500/20 rounded-full animate-ping"></div>
                <div className="w-28 h-28 bg-rose-600 rounded-full animate-pulse flex items-center justify-center text-white font-black uppercase tracking-widest text-xs">Breathe</div>
              </div>
              <h2 className="text-white text-xl font-black uppercase tracking-tighter">Connecting {country} Hub</h2>
              <p className="text-rose-500 text-[9px] font-black uppercase tracking-widest mt-1">Protocol: {mood?.label}</p>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center text-center animate-in zoom-in-95 duration-700">
               <div className="mb-auto flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                  <span className="text-[7px] font-black text-white uppercase tracking-[0.3em]">Encrypted Connection</span>
               </div>

               <div className="relative mb-4">
                 <div className="w-28 h-28 rounded-[2rem] bg-indigo-500 overflow-hidden border-2 border-rose-500/50 p-1">
                    <img src="https://i.pravatar.cc/300?u=doc2" alt="Expert" className="w-full h-full object-cover rounded-[1.5rem]" />
                 </div>
                 <div className="absolute -bottom-1 -right-1 bg-white rounded-lg px-1.5 py-0.5 text-[7px] font-black text-gray-900 shadow-xl">VERIFIED</div>
               </div>

               <h3 className="text-white text-2xl font-black uppercase tracking-tighter leading-none">Dr. Amara Okoro</h3>
               <p className="text-rose-500 text-[9px] font-black uppercase tracking-[0.2em] mt-1.5">Specialist • {country} Hub</p>

               <div className="mt-8 grid grid-cols-2 gap-3 w-full">
                  <button className="py-3.5 bg-white/5 rounded-xl text-lg hover:bg-white/10 transition-all border border-white/10">🔇</button>
                  <button className="py-3.5 bg-white/5 rounded-xl text-lg hover:bg-white/10 transition-all border border-white/10">📹</button>
               </div>
               
               <button 
                onClick={() => navigate('/')} 
                className="mt-4 w-full py-5 bg-rose-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl hover:bg-rose-700 transition-all"
               >
                End Session
               </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
};

export default RedLine;
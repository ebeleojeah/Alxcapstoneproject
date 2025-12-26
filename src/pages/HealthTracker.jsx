import React, { useState } from 'react';

const HealthTracker = () => {
  const [showHelp, setShowHelp] = useState(false); // State for the Explainer Pop-up
  const [metrics, setMetrics] = useState({
    water: 5,
    sleep: 7.2,
    mood: 'Resilient',
    focus: 82,
    steps: 6402
  });

  const dailyGoals = [
    { id: 1, label: 'Hydration', value: metrics.water, unit: 'Glasses', target: 8, color: 'text-blue-500', icon: '💧', type: 'manual' },
    { id: 2, label: 'Sleep', value: metrics.sleep, unit: 'Hrs', target: 8, color: 'text-indigo-500', icon: '🌙', type: 'auto' },
    { id: 3, label: 'Movement', value: metrics.steps, unit: 'Steps', target: 10000, color: 'text-emerald-500', icon: '⚡', type: 'auto' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-left pb-20 relative">
      
      {/* 1. THE EMPATHY POP-UP (EXPLAINER MODAL) */}
      {showHelp && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowHelp(false)}></div>
          <div className="bg-white max-w-2xl w-full rounded-[3rem] p-10 shadow-2xl relative z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
            
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase mb-6 italic text-left">Understanding Sync</h2>
            
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-xl">📄</div>
                <h4 className="font-black text-xs uppercase tracking-widest text-indigo-600">Guardian Report</h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  This turns your weeks of data into a <strong>one-page health story</strong>. It speaks for you during consultations so you never have to worry about forgetting your symptoms.
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-xl">🔄</div>
                <h4 className="font-black text-xs uppercase tracking-widest text-emerald-600">Sync Device</h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Connects your wearables (Watch/Ring) to Xynth. It <strong>automatically</strong> tracks sleep and steps so you can focus on your emotional well-being instead of manual logging.
                </p>
              </div>
            </div>

            <button 
              onClick={() => setShowHelp(false)}
              className="w-full mt-10 bg-gray-900 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-indigo-600 transition-all"
            >
              I Understand
            </button>
          </div>
        </div>
      )}

      {/* 2. PAGE HEADER - Help Icon is now moved here */}
      <div className="bg-white border-b border-gray-100 px-6 py-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="text-left">
            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-3 italic">Biometric Command</p>
            <h1 className="text-6xl font-black text-gray-900 tracking-tighter uppercase leading-none">Vitals</h1>
          </div>
          
          <div className="flex items-center gap-4">
             {/* THE HELP ICON: Moved here as requested */}
             <button 
                onClick={() => setShowHelp(true)} 
                className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-xl hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all group"
             >
                <span className="group-hover:scale-125 transition-transform">❓</span>
             </button>

             <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-indigo-600 transition-all">
                Generate Guardian Report
             </button>
             
             <button className="bg-white border border-gray-200 text-gray-400 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:border-indigo-200 hover:text-indigo-600 transition-all">
                Sync Device
             </button>
          </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT GRID */}
      <div className="max-w-6xl mx-auto px-6 mt-12 grid lg:grid-cols-3 gap-10">
        
        {/* Left Column: Progress & Graph */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Metrics Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {dailyGoals.map(goal => (
              <div key={goal.id} className="bg-white p-8 rounded-[3.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                {goal.type === 'auto' && (
                    <span className="absolute top-6 right-6 text-[7px] font-black bg-slate-100 text-slate-400 px-2 py-1 rounded-full uppercase tracking-tighter">Auto-Sync</span>
                )}
                <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{goal.icon}</span>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 text-center">{goal.label}</p>
                <h3 className={`text-5xl font-black ${goal.color} tracking-tighter mb-1`}>
                    {goal.label === 'Movement' ? goal.value.toLocaleString() : goal.value}
                </h3>
                <p className="text-[10px] font-bold text-gray-300 uppercase italic mb-6">Target: {goal.target}</p>
                
                {goal.label === 'Hydration' && (
                    <div className="flex gap-2 mb-4">
                        <button 
                          onClick={() => setMetrics({...metrics, water: metrics.water + 1})} 
                          className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                        >
                          +
                        </button>
                    </div>
                )}

                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                   <div 
                    className={`h-full bg-current ${goal.color} transition-all duration-1000`} 
                    style={{ width: `${Math.min((goal.value / goal.target) * 100, 100)}%` }}
                   ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Activity Graph */}
          <div className="bg-white p-10 rounded-[4rem] shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-10">
              <div className="text-left">
                <h3 className="text-xl font-black text-gray-900 tracking-tight uppercase italic text-left">Vitality Trend</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-left">Biometric stability over time</p>
              </div>
              <div className="flex bg-slate-50 p-1.5 rounded-2xl gap-2">
                  {['7D', '30D', '1Y'].map(t => (
                      <button key={t} className={`px-4 py-2 rounded-xl text-[9px] font-black ${t === '7D' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}>{t}</button>
                  ))}
              </div>
            </div>
            
            <div className="h-72 w-full bg-slate-50 rounded-[3rem] flex items-end justify-between px-10 pb-8 border border-slate-50">
                {[40, 70, 45, 90, 65, 85, 60].map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-4 w-full">
                        <div 
                            className={`w-3 rounded-full transition-all duration-1000 ${i === 3 ? 'bg-indigo-600 shadow-lg shadow-indigo-200' : 'bg-slate-200'}`} 
                            style={{ height: `${h * 2}px` }}
                        ></div>
                        <span className="text-[8px] font-black text-gray-300 uppercase">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                    </div>
                ))}
            </div>
          </div>
        </div>

        {/* Right Column: Empathy & Journal */}
        <div className="space-y-8 text-left">
          
          <div className="bg-indigo-600 text-white p-10 rounded-[3.5rem] shadow-2xl shadow-indigo-200 relative overflow-hidden group">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-xl mb-6">💡</div>
              <h3 className="text-2xl font-black mb-4 leading-tight tracking-tight uppercase italic text-left">Predictive Insight</h3>
              <p className="text-indigo-100 text-sm leading-relaxed mb-8 font-medium text-left">
                "Your movement is up 15%, but deep sleep has decreased. We recommend a 10-minute 
                <span className="text-white underline ml-1 cursor-pointer">PodLab Wind-down</span> tonight to prevent burnout."
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-white overflow-hidden border-2 border-white/20">
                    <img src="https://i.pravatar.cc/100?img=5" alt="Dr. Aris" />
                </div>
                <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white">Dr. Aris</p>
                    <p className="text-[8px] font-bold text-indigo-200 uppercase tracking-widest">Mental Health Guardian</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-left">Victory Log</h3>
                <span className="text-xl">🏆</span>
            </div>
            <div className="space-y-4">
               <div className="p-5 bg-emerald-50 rounded-[2rem] border-l-4 border-emerald-500 text-left">
                  <p className="text-[8px] font-black text-emerald-600 mb-2 uppercase tracking-widest">Today's Win</p>
                  <p className="text-xs font-bold text-gray-700 leading-relaxed">"Choosing water over a third coffee. Mental clarity feels significantly higher."</p>
               </div>
               <button className="w-full py-6 border-2 border-dashed border-slate-100 rounded-[2.5rem] text-[9px] font-black text-gray-300 uppercase hover:bg-slate-50 transition-all">
                 + Record a New Victory
               </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HealthTracker;
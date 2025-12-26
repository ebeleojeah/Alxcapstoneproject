import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ExpertDashboard = () => {
  const navigate = useNavigate();
  const [isUploading, setIsUploading] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Reproductive Health');
  
  // MOCK STATE: Change this to true to test the "Live" transition
  const [isVerified, setIsVerified] = useState(false); 

  const categories = [
    "Rhinoplasty", "Mental Health", "Hormonal Health", "Biohacking", 
    "Longevity", "Aesthetics", "Clinical Nutrition"
  ];

  const stats = [
    { label: 'Guardianship', value: '1.2k', color: 'text-indigo-600', sub: 'Trusting Explorers', icon: '👥' },
    { label: 'Pulse Reach', value: '14k', color: 'text-blue-600', sub: 'Insight Views', icon: '📈' },
    { label: 'Xynth Credits', value: '$2,500', color: 'text-emerald-500', sub: 'Available', icon: '💰' },
    { label: 'Media Slots', value: '12 / 50', color: 'text-rose-500', sub: 'Used', icon: '📁' }
  ];

  const handleLiveClick = () => {
    if (isVerified) {
      navigate('/live');
    } else {
      setShowStatusModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-white p-6 md:px-12 md:py-8 font-sans text-left relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. COMPACT HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
                <span className="bg-indigo-600 text-white text-[7px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">Node 01</span>
                {!isVerified && <span className="text-amber-500 text-[7px] font-black uppercase tracking-widest animate-pulse">● Vetting Pending</span>}
            </div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-none">Guardian Console</h1>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={() => setIsUploading(true)}
              className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-black uppercase text-[9px] tracking-widest hover:bg-indigo-600 transition-all shadow-xl active:scale-95"
            >
              + Create Insight
            </button>
            <button 
              onClick={handleLiveClick}
              className={`px-8 py-4 rounded-2xl font-black uppercase text-[9px] tracking-widest transition-all shadow-lg flex items-center gap-2 active:scale-95
                ${isVerified ? 'bg-rose-600 text-white hover:bg-rose-700' : 'bg-slate-100 text-gray-400'}`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${isVerified ? 'bg-white animate-pulse' : 'bg-gray-300'}`}></div>
              Go Live
            </button>
          </div>
        </div>

        {/* 2. STATS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-50 p-6 rounded-[2.5rem] border border-transparent hover:border-indigo-50 hover:bg-white hover:shadow-xl transition-all group">
              <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
              <p className={`text-3xl font-black ${stat.color} tracking-tighter`}>{stat.value}</p>
              <p className="text-[8px] font-black text-gray-300 uppercase mt-1 tracking-widest">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* 3. PERFORMANCE & SECURITY */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-[3rem] border border-gray-100 p-8 shadow-sm">
                <div className="flex flex-col items-center justify-center py-12 border-4 border-dashed border-slate-50 rounded-[2.5rem] bg-slate-50/30">
                    <p className="text-gray-900 font-black uppercase text-[10px] tracking-widest italic">Clinical Archive Empty</p>
                    <button onClick={() => setIsUploading(true)} className="mt-4 text-indigo-600 font-black uppercase text-[9px] tracking-widest hover:underline">Start Your Journey →</button>
                </div>
            </div>

            <div 
              onClick={() => setShowStatusModal(true)}
              className="bg-indigo-600 rounded-[3rem] p-8 text-white shadow-xl cursor-pointer hover:scale-[1.01] transition-transform flex flex-col justify-center"
            >
                <h3 className="text-sm font-black uppercase tracking-tight mb-6 italic">Trust Protocol</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-[10px] font-black">✓</div>
                        <p className="text-[10px] font-black uppercase tracking-wider">Credentials</p>
                    </div>
                    <div className={`flex items-center gap-4 ${isVerified ? 'opacity-100' : 'opacity-40'}`}>
                        <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-[10px] font-black">{isVerified ? '✓' : '2'}</div>
                        <p className="text-[10px] font-black uppercase tracking-wider">Verification</p>
                    </div>
                </div>
            </div>
        </div>

        {/* 4. MODAL: VERIFICATION REASON */}
        {showStatusModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-md" onClick={() => setShowStatusModal(false)}></div>
            <div className="bg-white w-full max-w-sm rounded-[3rem] p-10 relative z-10 shadow-2xl animate-in zoom-in-95 duration-300 text-center">
              <div className="w-16 h-16 bg-rose-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-2xl">🚫</div>
              <h2 className="text-xl font-black uppercase tracking-tighter text-gray-900">Protocol Restricted</h2>
              <p className="text-gray-500 font-bold text-[11px] mt-4 leading-relaxed uppercase tracking-tight">
                Complete medical verification to broadcast.
              </p>
              <button onClick={() => setShowStatusModal(false)} className="w-full mt-8 bg-gray-900 text-white py-4 rounded-2xl font-black uppercase text-[9px] tracking-widest">Acknowledge</button>
            </div>
          </div>
        )}

        {/* 5. MODAL: COMPACT CREATE INSIGHT */}
        {isUploading && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-xl" onClick={() => setIsUploading(false)}></div>
            <div className="bg-white w-full max-w-xl rounded-[3rem] p-8 md:p-10 relative z-10 shadow-2xl animate-in zoom-in duration-300">
              
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black uppercase tracking-tighter">New Protocol</h2>
                <button onClick={() => setIsUploading(false)} className="text-gray-400 hover:text-gray-900 font-black">✕</button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Media Upload */}
                    <div className="aspect-video bg-slate-50 border-2 border-dashed border-gray-100 rounded-3xl flex flex-col items-center justify-center group hover:border-indigo-300 transition-all cursor-pointer">
                        <span className="text-2xl mb-2">📸</span>
                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Add Media</p>
                    </div>

                    {/* Category Selection */}
                    <div className="flex flex-col justify-center gap-3">
                        <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Medical Category</label>
                        <select 
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full bg-slate-50 border-none rounded-xl py-4 px-4 font-black text-[10px] uppercase tracking-widest outline-none focus:ring-1 focus:ring-indigo-600"
                        >
                            {categories.map(cat => <option key={cat}>{cat}</option>)}
                        </select>
                    </div>
                </div>

                {/* Insight Description (Text Area) */}
                <div>
                  <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2 block">Clinical Context</label>
                  <textarea 
                    rows="3"
                    placeholder="ENTER MEDICAL PROTOCOL DETAILS..."
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-bold text-xs outline-none focus:ring-1 focus:ring-indigo-600 placeholder:text-gray-300 leading-relaxed no-scrollbar"
                  ></textarea>
                </div>

                <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-indigo-700 transition-all active:scale-95">
                    Publish Insight
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpertDashboard;
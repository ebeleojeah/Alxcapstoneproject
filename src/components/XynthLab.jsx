import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const XynthLab = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('ai'); // ai, journal, vault
  const [aiQuery, setAiQuery] = useState('');
  const [journalText, setJournalText] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Sidebar Panel */}
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        
        {/* Lab Header */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">The Lab</h2>
          </div>
          <button onClick={onClose} className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-xl hover:bg-red-50 hover:text-red-500 transition-colors">✕</button>
        </div>

        {/* Lab Navigation */}
        <div className="flex px-8 pt-6 gap-6">
          {['ai', 'journal', 'vault'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${
                activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-300'
              }`}
            >
              {tab === 'ai' ? 'Ask Xynth' : tab}
            </button>
          ))}
        </div>

        {/* Main Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-8 text-left scrollbar-hide">
          
          {/* TAB 1: ASK XYNTH (AI) */}
          {activeTab === 'ai' && (
            <div className="space-y-6 flex flex-col h-full">
              <div className="bg-indigo-50 p-6 rounded-[2rem] border border-indigo-100">
                <p className="text-xs font-bold text-indigo-900 leading-relaxed italic">
                  "Hello, I'm your Xynth Assistant. I can help you decode medical jargon, prepare for doctor visits, or explain your health trends with empathy."
                </p>
              </div>

              <div className="space-y-4 pb-4">
                <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                   <p className="text-[9px] font-black text-gray-400 uppercase mb-2">Suggested Action</p>
                   <p className="text-xs font-bold text-gray-700">"Explain my blood pressure results from yesterday."</p>
                </div>
                <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                   <p className="text-[9px] font-black text-gray-400 uppercase mb-2">Suggested Action</p>
                   <p className="text-xs font-bold text-gray-700">"How should I talk to my GP about anxiety?"</p>
                </div>
              </div>

              {/* Input moved inside the flow but pushed to bottom using flex-grow */}
              <div className="mt-auto pt-6">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask anything..."
                    className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 font-bold text-sm focus:ring-2 focus:ring-indigo-500 pr-16"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                  />
                  <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-200 transition-transform active:scale-90">➜</button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JOURNAL */}
          {activeTab === 'journal' && (
            <div className="space-y-6 flex flex-col h-full">
              <div className="flex gap-4">
                <button className="flex-1 py-6 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center group hover:bg-slate-50 transition-all">
                  <span className="text-xl mb-1 group-hover:scale-110 transition-transform">🎙️</span>
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Voice Memo</p>
                </button>
                <button className="flex-1 py-6 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center group hover:bg-slate-50 transition-all">
                  <span className="text-xl mb-1 group-hover:scale-110 transition-transform">📸</span>
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Attach Photo</p>
                </button>
              </div>

              <div className="flex-grow flex flex-col min-h-[300px]">
                <p className="text-[9px] font-black text-gray-400 uppercase mb-3 tracking-widest ml-2">New Entry</p>
                <textarea 
                  className="w-full flex-grow bg-slate-50 border-none rounded-[2rem] p-6 font-bold text-sm focus:ring-2 focus:ring-indigo-500 resize-none placeholder:text-slate-300"
                  placeholder="How does your body feel today?"
                  value={journalText}
                  onChange={(e) => setJournalText(e.target.value)}
                />
                <button className="mt-4 w-full bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-indigo-100 hover:bg-gray-900 transition-all">
                  Store Entry
                </button>
              </div>

              <div className="space-y-4 pt-8">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-2">Previous Notes</p>
                <div className="p-6 bg-slate-50 rounded-[2rem] border border-transparent">
                  <p className="text-[8px] font-black text-indigo-400 uppercase tracking-widest mb-2">Dec 24, 2025</p>
                  <p className="text-sm font-bold text-gray-700 italic">"Feeling much better after syncing my sleep data. The trends are showing real progress."</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: THE VAULT */}
          {activeTab === 'vault' && (
            <div className="grid grid-cols-2 gap-4">
              {['Rights Advice', 'Fitness Tips', 'Podcasts', 'Pulse Clips'].map(cat => (
                <div key={cat} className="aspect-square bg-slate-50 rounded-[2.5rem] p-6 flex flex-col justify-between hover:bg-indigo-50 transition-colors cursor-pointer group">
                  <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all text-sm">📂</div>
                  <p className="text-[10px] font-black text-gray-900 uppercase tracking-widest leading-tight">{cat}</p>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer Controls */}
        <div className="p-8 border-t border-slate-100 bg-slate-50/50">
          <div className="grid grid-cols-2 gap-4">
            <Link to="/profile" onClick={onClose} className="flex items-center gap-3 p-2 group">
              <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center text-white text-xs group-hover:bg-indigo-600 transition-colors">⚙️</div>
              <p className="text-[10px] font-black uppercase text-gray-500">Settings</p>
            </Link>
            <button className="flex items-center gap-3 p-2 group">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xs text-red-500 group-hover:bg-red-50 transition-colors">⬅️</div>
              <p className="text-[10px] font-black uppercase text-red-500">Logout</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default XynthLab;
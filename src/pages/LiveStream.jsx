import React, { useState } from 'react';

const LiveStream = () => {
  const [isGuestLive, setIsGuestLive] = useState(false);
  const [showGifts, setShowGifts] = useState(false);
  const [activeTab, setActiveTab] = useState('local');
  const [showChatMobile, setShowChatMobile] = useState(false);

  const streamers = [
    // 8 LOCAL PROFILES
    { id: 1, name: "Dr. Sarah Mensah", topic: "Maternal Health", region: "local", viewers: "2.4k", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=150" },
    { id: 2, name: "Nurse Faith", topic: "Midwifery", region: "local", viewers: "1.2k", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150" },
    { id: 3, name: "Dr. Kofi Boateng", topic: "Cardiology", region: "local", viewers: "850", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150" },
    { id: 4, name: "Dr. Ama Poku", topic: "Pediatrics", region: "local", viewers: "3.1k", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=151" },
    { id: 5, name: "Nurse Joyce", topic: "Public Health", region: "local", viewers: "900", img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=150" },
    { id: 6, name: "Dr. Yaw Adu", topic: "Neurology", region: "local", viewers: "1.1k", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=151" },
    { id: 7, name: "Dr. Esi Gakpo", topic: "Dermatology", region: "local", viewers: "2.2k", img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=150" },
    { id: 8, name: "Dr. Ben Tetteh", topic: "Orthopedics", region: "local", viewers: "740", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=152" },

    // 13 GLOBAL PROFILES
    { id: 11, name: "Dr. Julian", topic: "Clinical Aesthetics", region: "global", viewers: "12.1k", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150" },
    { id: 12, name: "Dr. Elena Smith", topic: "Virology", region: "global", viewers: "45k", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=153" },
    { id: 13, name: "Prof. Hans", topic: "Bio-Genetics", region: "global", viewers: "8.4k", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=150" },
    { id: 14, name: "Dr. Chen", topic: "Traditional Medicine", region: "global", viewers: "15.2k", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=154" },
    { id: 15, name: "Dr. Marcus", topic: "Telemedicine Tech", region: "global", viewers: "6.7k", img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=150" },
    { id: 16, name: "Nurse Clara", topic: "Emergency Care", region: "global", viewers: "22k", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150" },
    { id: 17, name: "Dr. Sofia", topic: "Psychology", region: "global", viewers: "10.1k", img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=155" },
    { id: 18, name: "Dr. Ahmed", topic: "Radiology", region: "global", viewers: "5.5k", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=156" },
    { id: 19, name: "Dr. Isabella", topic: "Endocrinology", region: "global", viewers: "3.2k", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=157" },
    { id: 20, name: "Prof. Liam", topic: "Surgery", region: "global", viewers: "9.9k", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=158" },
    { id: 21, name: "Dr. Kim", topic: "Nutrition", region: "global", viewers: "14k", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=159" },
    { id: 22, name: "Dr. Rodriguez", topic: "Oncology", region: "global", viewers: "7.1k", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=160" },
    { id: 23, name: "Dr. Saito", topic: "Sports Medicine", region: "global", viewers: "4.8k", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=161" },
  ];

  const gifts = [
    { name: 'Heart', price: 10, icon: '💝', value: '$1' },
    { name: 'Medal', price: 100, icon: '🏅', value: '$10' },
    { name: 'Stethoscope', price: 500, icon: '🩺', value: '$50' },
    { name: 'Hospital', price: 10000, icon: '🏥', value: '$1000' },
  ];

  const filteredStreamers = streamers.filter(s => s.region === activeTab);

  return (
    <div className="h-screen bg-black text-white flex flex-col lg:flex-row overflow-hidden font-sans">
      
      {/* 1. DISCOVERY SIDEBAR (Desktop Only) */}
      <aside className="hidden lg:flex lg:w-72 h-full bg-[#0F172A] border-r border-white/5 flex-col flex-shrink-0">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.4em] italic mb-6">80/20 Discovery</h2>
          <div className="flex bg-black rounded-2xl p-1 border border-white/5">
            {['local', 'global'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-xl text-[9px] font-black uppercase transition-all ${activeTab === tab ? 'bg-indigo-600 text-white' : 'text-gray-500'}`}>{tab}</button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {filteredStreamers.map(s => (
            <div key={s.id} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group">
              <img src={s.img} className="w-10 h-10 rounded-xl object-cover border border-white/10 group-hover:border-indigo-500/50" alt="" />
              <div className="text-left overflow-hidden">
                <p className="text-[10px] font-black truncate">{s.name}</p>
                <p className="text-[8px] text-indigo-400 font-bold uppercase truncate italic">{s.topic}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* 2. MAIN VIEWPORT (Scrollable on Mobile) */}
      <main className="flex-1 h-full overflow-y-auto lg:overflow-hidden bg-black flex flex-col relative no-scrollbar">
        
        {/* TOP SECTION: THE STREAM */}
        <div className="relative w-full aspect-video lg:flex-1 p-4 lg:p-6 min-h-[350px] lg:min-h-0">
          <div className="relative w-full h-full bg-slate-900 rounded-[2.5rem] overflow-hidden border-4 border-white/5 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80" className="w-full h-full object-cover opacity-80" alt="Stream" />
            
            {/* MINI GUEST SLOT */}
            {isGuestLive && (
              <div className="absolute top-4 right-4 lg:top-10 lg:right-10 w-24 h-32 lg:w-36 lg:h-52 bg-black/40 backdrop-blur-3xl rounded-[2rem] border-2 border-indigo-500/50 shadow-2xl flex flex-col items-center justify-center z-40 animate-in zoom-in-90">
                <span className="text-xl animate-pulse">🎙️</span>
                <p className="text-[7px] font-black uppercase text-indigo-300 mt-2">Guest</p>
                <button onClick={() => setIsGuestLive(false)} className="mt-4 text-[8px] font-black text-rose-500 uppercase tracking-tighter hover:scale-110 transition-transform">Drop</button>
              </div>
            )}

            <div className="absolute top-6 left-6 flex items-center gap-3">
              <span className="bg-rose-600 px-3 py-1 rounded-full text-[9px] font-black tracking-widest animate-pulse">LIVE</span>
              <button onClick={() => setShowChatMobile(true)} className="lg:hidden bg-indigo-600/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase border border-white/20 shadow-lg">Open Intelligence</button>
            </div>

            <div className="absolute bottom-6 left-6 text-left pointer-events-none">
              <h3 className="text-xl lg:text-3xl font-black uppercase tracking-tighter leading-tight">Dr. Sarah Mensah</h3>
              <p className="text-[9px] lg:text-[11px] font-bold text-indigo-400 uppercase tracking-widest mt-1">OB-GYN • Expert</p>
            </div>
          </div>
        </div>

        {/* INTERACTION CONTROLS */}
        <div className="p-4 lg:p-8 flex items-center justify-between gap-4 z-50">
          <button onClick={() => setIsGuestLive(!isGuestLive)} className="flex-1 lg:flex-none bg-white text-black px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-xl">
            {isGuestLive ? 'Drop Explorer' : 'Bring Explorer'}
          </button>

          <div className="relative">
            <button onClick={() => setShowGifts(!showGifts)} className="bg-indigo-600 text-white px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 shadow-xl">
              Gifts 🪙
            </button>
            {showGifts && (
              <div className="absolute bottom-20 right-0 bg-white rounded-[2rem] p-4 flex gap-4 shadow-2xl animate-in slide-in-from-bottom-5 z-[100]">
                {gifts.map(g => (
                  <button key={g.name} className="flex flex-col items-center group">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-lg mb-1">{g.icon}</div>
                    <span className="text-[8px] font-black text-black">{g.price} 🪙</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE DISCOVERY (Combined Layout) */}
        <div className="lg:hidden p-4 space-y-6">
          <div className="h-[2px] bg-white/5 w-16 mx-auto rounded-full" />
          
          <div className="flex items-center justify-between px-2">
            <h2 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.4em] italic">80/20 Discovery</h2>
            <div className="flex gap-2 text-[8px] font-bold text-white/30 uppercase">Local & Global</div>
          </div>

          <div className="flex bg-[#0F172A] rounded-2xl p-1 border border-white/5">
            {['local', 'global'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase transition-all ${activeTab === tab ? 'bg-indigo-600 text-white' : 'text-gray-500'}`}>{tab}</button>
            ))}
          </div>

          {/* Quick swipe horizontal row */}
          <div className="flex overflow-x-auto gap-4 no-scrollbar pb-2 snap-x">
            {filteredStreamers.slice(0, 5).map(s => (
              <div key={`h-${s.id}`} className="flex-shrink-0 w-64 flex items-center gap-4 bg-[#0F172A] p-4 rounded-[2rem] border border-white/5 snap-start">
                <img src={s.img} className="w-12 h-12 rounded-2xl object-cover border border-white/10" alt="" />
                <div className="text-left flex-1 overflow-hidden">
                  <p className="text-[11px] font-black tracking-tight truncate">{s.name}</p>
                  <p className="text-[9px] text-indigo-400 font-bold uppercase italic truncate">{s.topic}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed vertical list */}
          <div className="grid grid-cols-1 gap-3 pb-24">
            {filteredStreamers.map(s => (
              <div key={`v-${s.id}`} className="flex items-center gap-4 bg-[#0F172A] p-4 rounded-[2rem] border border-white/5">
                <img src={s.img} className="w-12 h-12 rounded-2xl object-cover border border-white/10" alt="" />
                <div className="text-left flex-1">
                  <p className="text-[11px] font-black tracking-tight">{s.name}</p>
                  <p className="text-[9px] text-indigo-400 font-bold uppercase italic">{s.topic}</p>
                </div>
                <div className="text-[9px] font-black text-gray-500 uppercase">{s.viewers} 🔥</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* 3. LIVE INTELLIGENCE (Responsive Column) */}
      <section className={`
        ${showChatMobile ? 'fixed inset-x-0 bottom-0 h-[60vh] z-[110] translate-y-0' : 'fixed inset-x-0 bottom-0 h-[60vh] translate-y-full lg:translate-y-0'}
        lg:relative lg:flex lg:w-80 h-full bg-black lg:border-l border-white/5 flex-col flex-shrink-0 transition-transform duration-500 ease-in-out
      `}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between lg:justify-start">
           <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 italic">Live Intelligence</h3>
           <button onClick={() => setShowChatMobile(false)} className="lg:hidden text-[9px] font-black text-white/40 uppercase">Close</button>
        </div>

        <div className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar">
           <div className="space-y-4">
              <p className="text-[10px] text-left leading-relaxed"><span className="text-indigo-400 font-black uppercase mr-2">Admin:</span> Protocol Alpha Secured.</p>
              <p className="text-[10px] text-left leading-relaxed"><span className="text-blue-400 font-black uppercase mr-2">Xynth:</span> Empathy-first UI check.</p>
              <p className="text-[10px] text-left leading-relaxed"><span className="text-white/40 font-black uppercase mr-2">Healthy_Life:</span> Viewing from Accra.</p>
           </div>
        </div>

        <div className="p-6 bg-slate-900/50 lg:bg-transparent border-t border-white/5">
          <div className="relative">
            <input type="text" placeholder="TYPE MESSAGE..." className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-[10px] font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-indigo-600 transition-all" />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-500 font-black text-[9px] hover:text-white transition-colors">SEND</button>
          </div>
        </div>
      </section>

      {showChatMobile && <div onClick={() => setShowChatMobile(false)} className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] animate-in fade-in duration-300" />}

    </div>
  );
};

export default LiveStream;
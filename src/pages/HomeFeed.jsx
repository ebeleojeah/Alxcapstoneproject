import React, { useState } from 'react';

const HomeFeed = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Reproductive', 'Surgery', 'Fitness', 'Mental Health', 'Nutrition'];

  const feedItems = [
    {
      id: 1,
      type: 'Global Trend',
      category: 'Surgery',
      title: "Modern Rhinoplasty: Precision Recovery in 2025",
      author: "Dr. Julian",
      role: "Plastic Surgeon",
      img: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=800",
      color: "bg-indigo-600"
    },
    {
      id: 2,
      type: 'Near You',
      category: 'Reproductive',
      title: "Safe Contraceptive Options & Clinical Guidance.",
      author: "Nurse Faith",
      role: "Midwife",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
      color: "bg-gray-900"
    },
    {
      id: 3,
      type: 'Local Expert',
      category: 'Mental Health',
      title: "CBT Frameworks for High-Stress Performance.",
      author: "Dr. Aris",
      role: "Psychologist",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
      color: "bg-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-left pb-32">
      
      {/* 1. SECTION HEADER */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b-4 border-gray-900 pb-10">
          <div>
            <p className="text-[12px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-4 italic">The 80/20 Intelligence</p>
            <h1 className="text-7xl font-black text-gray-900 tracking-tighter uppercase leading-[0.8]">
              Pulse Feed<span className="text-indigo-600">.</span>
            </h1>
          </div>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest max-w-[200px] leading-tight">
            Mixing local clinical expertise with global health trends.
          </p>
        </div>
      </div>

      {/* 2. STICKY CATEGORY SELECTOR */}
      <div className="sticky top-[80px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 px-6 py-6 mb-12">
        <div className="max-w-7xl mx-auto flex gap-4 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap border-2
                ${activeCategory === cat 
                  ? 'bg-gray-900 text-white border-gray-900 shadow-xl' 
                  : 'bg-white text-slate-400 border-gray-100 hover:border-indigo-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. THE MIXED GRID */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {feedItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              {/* Media Container */}
              <div className="relative aspect-square rounded-[3.5rem] overflow-hidden mb-8 shadow-sm group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] transition-all duration-700 border border-slate-100">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                
                {/* 80/20 Badge Overlay */}
                <div className="absolute top-8 left-8">
                  <span className={`${item.color} text-white text-[9px] font-black px-5 py-2.5 rounded-2xl uppercase tracking-[0.2em] shadow-2xl`}>
                    {item.type}
                  </span>
                </div>

                {/* Play/View Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                        <span className="text-gray-900 text-xl">→</span>
                    </div>
                </div>
              </div>

              {/* Content Details */}
              <div className="px-4">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{item.category}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">4 min read</span>
                </div>
                
                <h3 className="text-3xl font-black text-gray-900 tracking-tighter leading-[0.95] mb-6 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 border-2 border-white shadow-sm overflow-hidden flex-shrink-0">
                    <img src={`https://i.pravatar.cc/100?u=${item.author}`} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-gray-900 uppercase tracking-tight">{item.author}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* INFINITE SCROLL INDICATOR */}
        <div className="mt-24 flex flex-col items-center">
            <div className="w-px h-20 bg-gradient-to-b from-indigo-600 to-transparent mb-8"></div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em] animate-pulse">Loading Deep Intelligence</p>
        </div>
      </div>
    </div>
  );
};

export default HomeFeed;
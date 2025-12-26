import React, { useState } from 'react';

const PodLab = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isPlaying, setIsPlaying] = useState(null);

  const categories = ['All', "Women's Rights", 'Surgery', 'Mental Health', 'Nutrition', 'Fitness'];

  const podcasts = [
    // WOMEN'S RIGHTS
    {
      id: 1,
      title: "The Future of Reproductive Rights",
      expert: "Barrister Amina",
      category: "Women's Rights",
      duration: "45 mins",
      plays: "12.4k",
      img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=400",
      description: "Navigating legal landscapes for women in 2025."
    },
    {
      id: 11,
      title: "Gender Equality in Healthcare",
      expert: "Advocate Sarah",
      category: "Women's Rights",
      duration: "38 mins",
      plays: "9.1k",
      img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=400",
      description: "Breaking down systemic bias in modern medical treatment."
    },
    {
      id: 12,
      title: "Maternal Policy Reforms",
      expert: "Dr. Elena Vance",
      category: "Women's Rights",
      duration: "52 mins",
      plays: "15.2k",
      img: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=400",
      description: "How new laws are protecting postpartum workers."
    },
    {
      id: 13,
      title: "Digital Privacy & Health Data",
      expert: "Tech Lawyer James",
      category: "Women's Rights",
      duration: "30 mins",
      plays: "7.4k",
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400",
      description: "Protecting your intimate health data in the app age."
    },
    {
      id: 14,
      title: "Empowerment through Education",
      expert: "Prof. Clara",
      category: "Women's Rights",
      duration: "41 mins",
      plays: "6.8k",
      img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=400",
      description: "The link between health literacy and legal agency."
    },

    // SURGERY
    {
      id: 2,
      title: "Understanding Rhinoplasty",
      expert: "Dr. Julian",
      category: "Surgery",
      duration: "28 mins",
      plays: "8.2k",
      img: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=400",
      description: "Everything you need to know about the recovery process."
    },
    {
      id: 21,
      title: "The Ethics of Bio-Enhancement",
      expert: "Dr. Marcus Thorne",
      category: "Surgery",
      duration: "40 mins",
      plays: "11k",
      img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400",
      description: "Where medicine meets human augmentation."
    },
    {
      id: 22,
      title: "Post-Op Scar Management",
      expert: "Dr. Lisa Wong",
      category: "Surgery",
      duration: "22 mins",
      plays: "5.4k",
      img: "https://images.unsplash.com/photo-1579154235602-3c27f3595d1e?auto=format&fit=crop&q=80&w=400",
      description: "Advanced clinical techniques for minimal visibility."
    },
    {
      id: 23,
      title: "Modern Liposuction Trends",
      expert: "Dr. Robert Klein",
      category: "Surgery",
      duration: "35 mins",
      plays: "13.2k",
      img: "https://images.unsplash.com/photo-1612776572997-76cc42e058c3?auto=format&fit=crop&q=80&w=400",
      description: "Discussing VASER vs Traditional techniques."
    },
    {
      id: 24,
      title: "Anesthesia: Safety First",
      expert: "Dr. Karen Smith",
      category: "Surgery",
      duration: "44 mins",
      plays: "4.1k",
      img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&q=80&w=400",
      description: "Demystifying the operating room for patients."
    },

    // MENTAL HEALTH
    {
      id: 31,
      title: "Breaking Anxiety Loops",
      expert: "Dr. Aris",
      category: "Mental Health",
      duration: "31 mins",
      plays: "22k",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400",
      description: "CBT strategies for high-performance individuals."
    },
    {
      id: 32,
      title: "The Sleep-Depression Link",
      expert: "Sleep Scientist Dan",
      category: "Mental Health",
      duration: "48 mins",
      plays: "19.5k",
      img: "https://images.unsplash.com/photo-1511295742364-91190082d107?auto=format&fit=crop&q=80&w=400",
      description: "How circadian rhythm repairs your emotional state."
    },
    {
      id: 33,
      title: "Trauma and the Body",
      expert: "Therapist June",
      category: "Mental Health",
      duration: "55 mins",
      plays: "10.1k",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400",
      description: "Understanding somatic healing and processing."
    },
    {
      id: 34,
      title: "Mindfulness for Skeptics",
      expert: "Zen Master Ken",
      category: "Mental Health",
      duration: "25 mins",
      plays: "8.8k",
      img: "https://images.unsplash.com/photo-1499209974431-9dac3adaf471?auto=format&fit=crop&q=80&w=400",
      description: "Practical breathing work for the hyper-busy."
    },
    {
      id: 35,
      title: "The Narcissism Pandemic",
      expert: "Psych. David",
      category: "Mental Health",
      duration: "60 mins",
      plays: "31k",
      img: "https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?auto=format&fit=crop&q=80&w=400",
      description: "Navigating toxic relationships in the digital age."
    },

    // NUTRITION
    {
      id: 3,
      title: "Gut Health & Mood",
      expert: "Dr. Chen",
      category: "Nutrition",
      duration: "32 mins",
      plays: "5.1k",
      img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400",
      description: "How your diet affects your mental clarity."
    },
    {
      id: 41,
      title: "The Glucose Revolution",
      expert: "Nutrionist Mia",
      category: "Nutrition",
      duration: "36 mins",
      plays: "14.2k",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400",
      description: "Managing insulin spikes for steady energy."
    },
    {
      id: 42,
      title: "Plant-Based Mastery",
      expert: "Chef Andre",
      category: "Nutrition",
      duration: "29 mins",
      plays: "6.7k",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400",
      description: "Getting complete proteins without meat."
    },
    {
      id: 43,
      title: "Supplements Decoded",
      expert: "Dr. Biohack",
      category: "Nutrition",
      duration: "42 mins",
      plays: "25.1k",
      img: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=400",
      description: "What actually works and what is just marketing."
    },
    {
      id: 44,
      title: "Fasting for Longevity",
      expert: "Dr. Peter",
      category: "Nutrition",
      duration: "50 mins",
      plays: "18.3k",
      img: "https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&q=80&w=400",
      description: "The science of autophagy and cell renewal."
    },

    // FITNESS
    {
      id: 51,
      title: "Zone 2 Training Secrets",
      expert: "Coach Rex",
      category: "Fitness",
      duration: "45 mins",
      plays: "12.8k",
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400",
      description: "The optimal heart rate for fat burning."
    },
    {
      id: 52,
      title: "Building Muscle Over 40",
      expert: "Trainer Liz",
      category: "Fitness",
      duration: "33 mins",
      plays: "9.2k",
      img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400",
      description: "Hormonal shifts and resistance training."
    },
    {
      id: 53,
      title: "Pilates vs Yoga",
      expert: "Yogini Tara",
      category: "Fitness",
      duration: "27 mins",
      plays: "7.1k",
      img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=400",
      description: "Choosing the right flow for your body type."
    },
    {
      id: 54,
      title: "Biohacking Your HIIT",
      expert: "Dr. Speed",
      category: "Fitness",
      duration: "39 mins",
      plays: "14k",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400",
      description: "Efficiency hacks for the 20-minute workout."
    },
    {
      id: 55,
      title: "The Science of Recovery",
      expert: "Physio Mike",
      category: "Fitness",
      duration: "41 mins",
      plays: "5.5k",
      img: "https://images.unsplash.com/photo-1517625622051-2fd5f3f00115?auto=format&fit=crop&q=80&w=400",
      description: "Cold therapy, massage, and active rest days."
    }
  ];

  const filteredPodcasts = activeCategory === 'All' 
    ? podcasts 
    : podcasts.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white font-sans text-left pb-40">
      
      {/* 1. HERO HEADER SECTION - Adjusted for global navbar height */}
      <div className="bg-slate-50 border-b border-gray-100 px-6 pt-24 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10">
            <div className="max-w-3xl">
              <p className="text-[12px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-6 italic">The Audio Lab</p>
              <h1 className="text-8xl font-black text-gray-900 tracking-tighter uppercase leading-[0.8] mb-8">
                PodLab<span className="text-indigo-600">.</span>
              </h1>
              <p className="text-xl text-gray-400 font-bold uppercase tracking-tight leading-relaxed">
                Curated high-authority audio insights. <br/>From legal advocacy to biometric performance.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CATEGORY BAR - Sticky under main nav */}
      <div className="sticky top-[80px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 px-6 py-6">
        <div className="max-w-7xl mx-auto flex gap-4 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-10 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all whitespace-nowrap border-2
                ${activeCategory === cat 
                  ? 'bg-gray-900 text-white border-gray-900 shadow-2xl' 
                  : 'bg-white text-slate-400 border-gray-100 hover:border-indigo-200 hover:text-indigo-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. PODCAST GRID */}
      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="flex justify-between items-end mb-16 border-l-4 border-indigo-600 pl-8">
            <div>
                <h2 className="text-[12px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3">Live Stream Feed</h2>
                <p className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Authority Network</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="text-right">
                  <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{filteredPodcasts.length} Modules</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase">Available Now</p>
               </div>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredPodcasts.map(pod => (
            <div 
              key={pod.id} 
              className="group cursor-pointer animate-in fade-in slide-in-from-bottom-6 duration-500"
              onClick={() => setIsPlaying(pod)}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden mb-8 bg-slate-100 shadow-sm group-hover:shadow-[0_40px_80px_-15px_rgba(79,70,229,0.3)] transition-all duration-700 border border-slate-100">
                <img src={pod.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                
                {/* Play Overlay */}
                <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/40 transition-all duration-500 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-all duration-500 delay-100">
                    <span className="text-gray-900 text-2xl ml-1">▶</span>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute top-8 left-8">
                  <span className="bg-white/95 backdrop-blur-md px-6 py-3 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-gray-900 shadow-xl border border-white">
                    {pod.duration}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="px-4">
                <p className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.25em] mb-4">{pod.category}</p>
                <h3 className="text-3xl font-black text-gray-900 tracking-tighter leading-[0.9] mb-4 group-hover:text-indigo-600 transition-colors duration-300">
                  {pod.title}
                </h3>
                <p className="text-[12px] font-black text-slate-400 uppercase tracking-widest mb-6 italic">With {pod.expert}</p>
                <p className="text-base font-bold text-slate-500 leading-relaxed line-clamp-2">
                  {pod.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PERSISTENT AUDIO PLAYER - Dark & Chunky */}
      {isPlaying && (
        <div className="fixed bottom-0 left-0 right-0 z-[100] p-8 animate-in slide-in-from-bottom-12 duration-700">
          <div className="max-w-5xl mx-auto bg-[#0F172A] text-white rounded-[3.5rem] p-6 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 flex items-center gap-8 backdrop-blur-2xl">
            <div className="relative group">
               <img src={isPlaying.img} className="w-24 h-24 rounded-[2rem] object-cover shadow-2xl border-2 border-white/10" alt="" />
               <div className="absolute inset-0 bg-indigo-600/20 animate-pulse rounded-[2rem]"></div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Live Authority Stream</p>
              </div>
              <h4 className="text-2xl font-black truncate tracking-tighter uppercase">{isPlaying.title}</h4>
              <p className="text-[11px] font-black text-gray-500 uppercase tracking-widest mt-1">Specialist: {isPlaying.expert}</p>
            </div>

            <div className="flex items-center gap-8 pr-6">
              <button className="text-2xl opacity-40 hover:opacity-100 transition-all hover:scale-110">⏮</button>
              <button className="w-20 h-20 bg-white text-gray-900 rounded-full flex items-center justify-center text-2xl hover:scale-110 transition-all shadow-white/20 shadow-2xl">
                 <span className="mr-0">⏸</span>
              </button>
              <button className="text-2xl opacity-40 hover:opacity-100 transition-all hover:scale-110">⏭</button>
              <div className="h-10 w-px bg-white/10 mx-2"></div>
              <button 
                onClick={() => setIsPlaying(null)} 
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[12px] font-black hover:bg-rose-500 hover:text-white transition-all border border-white/5"
              >✕</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PodLab;
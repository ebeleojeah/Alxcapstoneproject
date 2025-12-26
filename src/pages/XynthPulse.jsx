import React, { useState, useMemo } from 'react';

const XynthPulse = ({ onOpenLab }) => {
  const [activeTab, setActiveTab] = useState('Global');
  const [newPost, setNewPost] = useState('');
  
  // DATA ENGINE
  const allPosts = useMemo(() => {
    const pioneers = [
      "Just finished my first month of cold plunges. My focus is through the roof.",
      "Anyone have tips for managing screen time fatigue?",
      "Finally found a nutrition plan that doesn't feel like a chore. Xynth community rocks.",
      "Day 45: The mental clarity is finally setting in.",
      "Has anyone tried the new wearable sync feature yet?",
      "Shoutout to the Guardian who helped me understand my cortisol labs!",
      "My fitness journey started here. 10kg down, a lifetime of health to go.",
      "Best herbal tea for deep sleep? Dropping my favorites in the thread.",
      "Recovering from surgery and the support here has been incredible.",
      "Morning mindfulness is a non-negotiable now."
    ];

    const experts = [
      "Rhinoplasty isn't just about the slope; it's about the airway.",
      "Botox for migraines is a game changer for clinical practice.",
      "The gut-brain axis is the foundation of modern longevity.",
      "Don't overlook Vitamin D levels during winter months.",
      "Intermittent fasting isn't for everyone—here is why.",
      "Clinical study: 10 minutes of meditation lowers BP by 10%.",
      "Post-op care for liposuction is as important as the surgery itself.",
      "Understanding your microbiome: A Guardian's guide."
    ];

    const following = [
      "I'm following this journey! Check out my latest results.",
      "Xynth Pioneer #402 just posted a massive update on metabolic health.",
      "My favorite Guardian just went live—check the replay.",
      "Consistency beats intensity every single time.",
      "Weekly check-in: Who else is hitting their macros?",
      "If you're reading this, go drink a glass of water.",
      "The 'Red Line' saved me an ER trip last night. Use it.",
      "Building a lifestyle, not a quick fix."
    ];

    const generate = (arr, role, specialty = null) => arr.map((text, i) => ({
      id: Math.random(),
      author: role === 'expert' ? `Dr. Guardian ${i + 1}` : `Pioneer ${i + 101}`,
      role: role,
      specialty: specialty || (role === 'expert' ? 'Medical Expert' : 'Explorer'),
      content: text,
      likes: Math.floor(Math.random() * 500) + 50,
      reshares: Math.floor(Math.random() * 100) + 5,
      time: `${i + 1}h ago`,
      image: i % 4 === 0 ? `https://picsum.photos/seed/${i + (role === 'expert' ? 50 : 10)}/600/300` : null
    }));

    return {
      Global: [...generate(pioneers, 'pioneer'), ...generate(experts.slice(0, 2), 'expert', 'Specialist')],
      Following: generate(following, 'pioneer'),
      Verified: generate(experts, 'expert', 'Health Guardian')
    };
  }, []);

  const currentPosts = activeTab === 'Global' ? allPosts.Global : 
                       activeTab === 'Following' ? allPosts.Following : allPosts.Verified;

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 text-left">
      
      {/* 1. COMPACT HEADER */}
      <div className="bg-white border-b border-gray-100 px-6 pt-12 pb-8">
        <div className="max-w-3xl mx-auto flex justify-between items-end gap-6">
          <div>
            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-1 italic">Collective Intelligence</p>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-none">The Pulse</h1>
          </div>
          <button 
            onClick={onOpenLab}
            className="bg-[#0F172A] text-white px-6 py-3 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] shadow-lg hover:bg-indigo-600 transition-all"
          >
            🧪 The Lab
          </button>
        </div>
      </div>

      <div className="max-w-xl mx-auto pt-8 px-4">
        
        {/* 2. FUNCTIONAL POST CREATOR */}
        <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-slate-100 mb-8 transition-all focus-within:ring-2 focus-within:ring-indigo-100">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden border border-white shadow-sm">
                <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-4">
              <textarea 
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your health journey..."
                className="w-full bg-transparent pt-2 text-gray-800 font-bold text-sm focus:outline-none resize-none min-h-[60px]"
              />
              <div className="flex justify-between items-center border-t border-slate-50 pt-3">
                <div className="flex gap-2">
                  {/* PLUS BUTTON FOR MEDIA */}
                  <button className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-slate-100">
                    <span className="text-lg font-black">+</span>
                  </button>
                  <button className="px-3 py-1 text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600">Add Media</button>
                </div>
                {/* PULSE/SEND BUTTON */}
                <button 
                  disabled={!newPost.trim()}
                  className={`px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${newPost.trim() ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
                >
                  Pulse →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. COMPACT FEED FILTERS */}
        <div className="flex gap-8 mb-6 border-b border-slate-200">
          {['Global', 'Following', 'Verified'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === tab ? 'text-indigo-600' : 'text-slate-400 hover:text-gray-900'}`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* 4. OPTIMIZED FEED */}
        <div className="space-y-4">
          {currentPosts.map((item) => (
            <div key={item.id} className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:border-indigo-100 transition-all duration-300">
              
              {/* Compact Post Header */}
              <div className="p-5 flex justify-between items-start">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl overflow-hidden border border-white shadow-sm">
                    <img src={`https://i.pravatar.cc/100?u=${item.author}`} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h4 className="font-black text-gray-900 text-xs uppercase tracking-tight">{item.author}</h4>
                      {item.role === 'expert' && (
                        <span className="bg-indigo-600 text-white text-[7px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">Guardian</span>
                      )}
                    </div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.specialty} • {item.time}</p>
                  </div>
                </div>
                <button className="text-slate-200 hover:text-indigo-600 transition-colors">•••</button>
              </div>

              {/* Post Content - Smaller text, less padding */}
              <div className="px-5 pb-4">
                <p className="text-gray-700 text-sm leading-relaxed font-bold tracking-tight italic">"{item.content}"</p>
              </div>

              {/* Optional Post Image - Adjusted Aspect Ratio to be shorter */}
              {item.image && (
                <div className="px-4 pb-4">
                  <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-inner border border-slate-50">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>
              )}

              {/* Action Bar - More compact gap */}
              <div className="px-6 py-3 bg-slate-50/30 flex gap-6 items-center border-t border-slate-50">
                <button className="flex items-center gap-2 group">
                  <span className="text-sm group-hover:scale-110 transition-transform">🤍</span>
                  <span className="text-[10px] font-black text-slate-900 uppercase">{item.likes}</span>
                </button>
                <button className="flex items-center gap-2 group">
                  <span className="text-sm group-hover:scale-110 transition-transform">💬</span>
                  <span className="text-[10px] font-black text-slate-900 uppercase">Reply</span>
                </button>
                <button className="flex items-center gap-2 group">
                  <span className="text-sm group-hover:scale-110 transition-transform">🔁</span>
                  <span className="text-[10px] font-black text-slate-900 uppercase">{item.reshares}</span>
                </button>
                <button className="ml-auto text-sm text-slate-300 hover:text-indigo-600 transition-all">🔖</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default XynthPulse;
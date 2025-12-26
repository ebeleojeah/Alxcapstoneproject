import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const PublicProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  const user = {
    name: "Dr. Sarah Mensah",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400",
    role: "expert",
    gender: "female",
    isVerified: false,
    expertise: "Clinical Aesthetics & Reproductive Endocrinology",
    bio: "Advocating for accessible reproductive education and women's health rights Rural communities. Certified Midwife and Counselor.",
    followers: "14.2k",
    following: "842",
    location: "New york, USA",
    personalMedia: [
      { 
        id: 1, 
        author: "PIONEER 101", 
        role: "EXPLORER", 
        time: "1H AGO",
        type: 'image', 
        url: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=60&w=400", 
        content: "Just finished my first month of cold plunges. My focus is through the roof.", 
        likes: 530, 
        reshares: 83 
      },
      { 
        id: 2, 
        author: "PIONEER 101", 
        role: "EXPLORER", 
        time: "3H AGO",
        type: 'image', 
        url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=60&w=400", 
        content: "Rare footage of my first cold plunges. My focus is through the roof.", 
        likes: 210, 
        reshares: 45 
      },
      { 
        id: 3, 
        author: "PIONEER 101", 
        role: "EXPLORER", 
        time: "5H AGO",
        type: 'video', 
        thumbnail: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=60&w=400", 
        content: "Therapy session walkthrough. Understanding the cellular response.", 
        likes: 890, 
        reshares: 112 
      }
    ],
    reshares: [
      { id: 101, author: "HEALTH LAB", role: "RESEARCH", time: "2H AGO", content: "Just finished cold plunges. The neural firing provides the clarity in the roof.", likes: 120, reshares: 12 },
      { id: 102, author: "DR. ARHIN", role: "EXPERT", time: "4H AGO", content: "Education is the core of our 2025 mission. This protocol is the baseline.", likes: 440, reshares: 98 }
    ]
  };

  // REUSABLE COMPACT CARD COMPONENT
  const DiscoveryCard = ({ item, isDark = false }) => (
    <div className={`rounded-[2rem] p-6 border shadow-sm transition-all hover:shadow-md w-full mx-auto ${isDark ? 'bg-[#0F172A] border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-900'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border border-slate-100">
            <img src={user.image} className="w-full h-full object-cover" alt="avatar" />
          </div>
          <div>
            <h4 className={`text-[10px] font-black tracking-tight uppercase leading-none ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.author}</h4>
            <p className={`text-[8px] font-bold tracking-widest mt-0.5 ${isDark ? 'text-indigo-400' : 'text-slate-400'}`}>{item.role} • {item.time}</p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-indigo-500 text-sm">•••</button>
      </div>

      {/* Content */}
      <p className={`text-[12px] font-bold leading-snug mb-4 italic ${isDark ? 'text-slate-200' : 'text-gray-700'}`}>
        "{item.content}"
      </p>

      {/* Media - Constrained height to prevent scrolling for a single post */}
      {(item.url || item.thumbnail) && (
        <div className="max-h-[260px] rounded-2xl overflow-hidden mb-4 relative border border-slate-100/10 bg-black/5 flex items-center justify-center">
          <img 
            src={item.url || item.thumbnail} 
            className="max-h-[260px] w-full object-cover" 
            alt="" 
          />
          {item.type === 'video' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">▶</div>
            </div>
          )}
        </div>
      )}

      {/* Interaction Bar */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100/10">
        <div className="flex gap-6">
          <button className="flex items-center gap-2 group">
            <span className="text-lg group-hover:scale-110 transition-transform">♡</span>
            <span className="text-[10px] font-black">{item.likes}</span>
          </button>
          <button className="flex items-center gap-2 group">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-indigo-500">Reply</span>
          </button>
          <button className="flex items-center gap-2 group">
            <div className="p-1.5 bg-indigo-500/10 rounded-md text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all">
               <span className="text-[10px]">🔄</span>
            </div>
            <span className="text-[10px] font-black">{item.reshares}</span>
          </button>
        </div>
        <button className="text-lg opacity-40 hover:opacity-100">🏷️</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-left overflow-x-hidden relative">
      
      {/* 1. COVER BACKDROP */}
      <div className={`h-72 w-full border-b border-gray-100 transition-colors duration-1000 ${user.role === 'expert' ? 'bg-gradient-to-r from-indigo-50 via-white to-purple-50' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto h-full relative">
           <div className="absolute top-10 left-10">
              <button 
                onClick={() => navigate('/profile')} 
                className="bg-white/80 backdrop-blur-md text-gray-900 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-100 shadow-xl hover:bg-indigo-600 hover:text-white transition-all"
              >
                ← Return to Editor
              </button>
           </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-32 pb-20 relative z-10">
        
        {/* 2. PROFILE HEADER */}
        <div className="flex flex-col md:flex-row items-center md:items-end gap-10 mb-12">
          <div className="relative shrink-0">
            <div className={`p-2 rounded-[4.5rem] ${user.role === 'expert' ? 'bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-2xl' : 'bg-gray-200'}`}>
                <img src={user.image} className="w-44 h-44 md:w-56 md:h-56 rounded-[4rem] object-cover border-8 border-white" alt={user.name} />
            </div>
            
            {/* RESTORED STATUS BADGE */}
            <button 
              onClick={() => setShowVerificationModal(true)} 
              className={`absolute -bottom-2 -right-2 p-4 rounded-3xl shadow-2xl border-4 border-white transform hover:scale-105 transition-all ${user.isVerified ? 'bg-indigo-600' : 'bg-amber-500'}`}
            >
              <div className="flex flex-col items-center px-2 text-white">
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">
                  {user.isVerified ? 'Verified' : 'Under Review'}
                </span>
              </div>
            </button>
          </div>

          <div className="flex-1 text-center md:text-left space-y-6 pb-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <h2 className="text-5xl font-black text-gray-900 tracking-tighter uppercase leading-none">{user.name}</h2>
              <button onClick={() => navigate('/inbox')} className="bg-indigo-600 text-white text-[10px] font-black px-8 py-3 rounded-full uppercase tracking-widest hover:bg-gray-900 transition-all shadow-lg">Send Message ✉️</button>
            </div>
            
            <div className="space-y-3">
              <p className="text-indigo-600 font-black text-[11px] uppercase tracking-[0.2em]">Specialization: {user.expertise}</p>
              <p className="text-gray-500 font-medium max-w-2xl text-base leading-relaxed italic border-l-4 border-slate-100 pl-6">"{user.bio}"</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                📍 {user.location}
              </p>
            </div>

            <div className="flex justify-center md:justify-start gap-12 pt-2">
              <div>
                <p className="text-2xl font-black text-gray-900 tracking-tighter leading-none">{user.followers}</p>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900 tracking-tighter leading-none">{user.following}</p>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Following</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. DISCOVERY ARCHIVE */}
        <div className="border-t border-gray-100 pt-16 text-left">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.5em] italic">The Discovery Archive</h3>
            
            <div className="flex bg-slate-50 p-2 rounded-[2rem] border border-slate-100 shadow-inner">
               <button 
                onClick={() => setActiveTab('personal')}
                className={`flex items-center gap-3 px-8 py-3 rounded-[1.5rem] transition-all ${activeTab === 'personal' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 <span className="text-lg">📁</span>
                 <span className="text-[10px] font-black uppercase tracking-widest">Personal Media</span>
               </button>
               <button 
                onClick={() => setActiveTab('reshares')}
                className={`flex items-center gap-3 px-8 py-3 rounded-[1.5rem] transition-all ${activeTab === 'reshares' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 <span className="text-lg">🔄</span>
                 <span className="text-[10px] font-black uppercase tracking-widest">Reshared</span>
               </button>
            </div>
          </div>

          {/* SINGLE COLUMN FEED - COMPACT WIDTH & HEIGHT */}
          <div className="max-w-xl mx-auto flex flex-col gap-10">
            {activeTab === 'personal' ? (
              user.personalMedia.map((item) => (
                <DiscoveryCard key={item.id} item={item} isDark={false} />
              ))
            ) : (
              user.reshares.map((share) => (
                <DiscoveryCard key={share.id} item={share} isDark={true} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
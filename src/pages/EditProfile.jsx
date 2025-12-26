import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EditProfile = () => {
  const navigate = useNavigate();
  const [postText, setPostText] = useState("");
  
  // 100% FULL DATA STATE
  const [media, setMedia] = useState({ 
    feed: [
      { id: 1, type: 'image', url: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=60&w=400", content: "Just finished my first month on the new protocol.", date: "Oct 24" },
      { id: 2, type: 'image', url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=60&w=400", content: "Rare tageudde my first cold plunges. My focus is to roof.", date: "Oct 24" },
      { id: 3, type: 'video', url: "vid1", thumbnail: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=60&w=400", content: "Therapy session walkthrough.", date: "Oct 24" }
    ],
    reshares: [
      { id: 101, originalAuthor: "[Author]", content: "Just me my first plunges of a round cold plunges. the pooed on the trooh." },
      { id: 102, originalAuthor: "[Author]", content: "Just finished cold plunges. Thee round fireer peeldis the placing in the roof." }
    ]
  });

  const [profileData, setProfileData] = useState({
    name: "Dr. Sarah Mensah",
    role: "OB-GYN Specialist",
    expertise: "Clinical Aesthetics & Reproductive Endocrinology",
    gender: "female",
    bio: "Pioneering women's health through precision medicine and compassionate care. 10+ years in clinical aesthetics.",
    location: "Accra, Ghana",
    followers: "14.2k",
    following: "842"
  });

  const [messages] = useState([
    { id: 1, sender: "Kofi Arhin", preview: "Dr. Sarah, I have a question about the protocol...", time: "2m ago" },
    { id: 2, sender: "Amara Okafor", preview: "The results from the lab are ready for review.", time: "1h ago" },
  ]);

  const handlePulse = () => {
    if(!postText.trim()) return;
    const newItem = {
      id: Date.now(),
      type: 'image',
      url: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=60&w=400",
      content: postText,
      date: "Just now"
    };
    setMedia({ ...media, feed: [newItem, ...media.feed.slice(0, 2)] });
    setPostText("");
  };

  const removeFeedItem = (id) => {
    setMedia({ ...media, feed: media.feed.filter(item => item.id !== id) });
  };

  const removeReshare = (id) => {
    setMedia({ ...media, reshares: media.reshares.filter(item => item.id !== id) });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-32 text-left">
      
      {/* 1. HERO HEADER */}
      <div className="bg-white border-b border-slate-100 px-6 pt-28 pb-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-10">
          <div>
            <div className="flex items-center gap-4 mb-4">
               <p className="text-[12px] font-black text-indigo-600 uppercase tracking-[0.4em] italic">Account Management</p>
               <button onClick={() => navigate('/user/sarah-mensah')} className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-100 hover:bg-emerald-600 hover:text-white transition-all">View Public Mode 👁️</button>
            </div>
            <h1 className="text-7xl font-black text-gray-900 tracking-tighter uppercase leading-none">Identity</h1>
          </div>
          
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex gap-10 items-center shadow-sm">
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Profile Integrity</p>
                <div className="w-48 h-3 bg-white rounded-full overflow-hidden border border-slate-200">
                    <div className="w-[85%] h-full bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.4)]"></div>
                </div>
            </div>
            <div className="flex -space-x-4">
                {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-2xl border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="" className="w-full h-full object-cover" />
                    </div>
                ))}
                <div className="w-10 h-10 rounded-2xl border-4 border-white bg-gray-900 flex items-center justify-center text-[10px] font-black text-white shadow-sm">+{profileData.followers}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-8">
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm text-center">
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Followers</p>
                   <p className="text-2xl font-black text-gray-900 tracking-tighter">{profileData.followers}</p>
                </div>
                <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm text-center">
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Following</p>
                   <p className="text-2xl font-black text-gray-900 tracking-tighter">{profileData.following}</p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-[3.5rem] shadow-sm border border-slate-100">
              <h3 className="text-[12px] font-black text-gray-900 uppercase tracking-[0.3em] mb-8 px-2">Message Hub</h3>
              <div className="space-y-4">
                {messages.map(msg => (
                  <div key={msg.id} className="p-4 rounded-2xl bg-slate-50 border border-transparent hover:border-indigo-100 cursor-pointer transition-all">
                    <p className="text-[10px] font-black text-gray-900 uppercase">{msg.sender}</p>
                    <p className="text-xs text-slate-500 truncate">{msg.preview}</p>
                  </div>
                ))}
                <button onClick={() => navigate('/inbox')} className="w-full py-4 text-[9px] font-black text-indigo-600 uppercase tracking-widest">Open Full Inbox →</button>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100">
              <h3 className="text-[12px] font-black text-gray-900 uppercase tracking-[0.3em] mb-10">Vital Bio-Data</h3>
              <div className="space-y-8">
                <div className="flex justify-center mb-10">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-[3rem] bg-indigo-100 overflow-hidden border-4 border-white shadow-2xl">
                            <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <button className="absolute bottom-0 right-0 bg-gray-900 text-white w-10 h-10 rounded-2xl flex items-center justify-center">📸</button>
                    </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Professional Name</label>
                  <input type="text" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white transition-all font-black text-sm uppercase outline-none" />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Area of Expertise</label>
                  <input type="text" value={profileData.expertise} onChange={(e) => setProfileData({...profileData, expertise: e.target.value})} className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white transition-all font-black text-sm uppercase outline-none text-indigo-600" />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Gender</label>
                  <select value={profileData.gender} onChange={(e) => setProfileData({...profileData, gender: e.target.value})} className="w-full px-8 py-5 rounded-2xl bg-slate-50 font-black text-[11px] uppercase tracking-widest outline-none">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Expert Mission</label>
                  <textarea rows="4" value={profileData.bio} onChange={(e) => setProfileData({...profileData, bio: e.target.value})} className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white transition-all font-bold text-sm leading-relaxed resize-none outline-none" />
                </div>
                <button className="w-full bg-[#0F172A] text-white py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.3em] mt-6 shadow-xl hover:bg-indigo-600 transition-all">Update Identity</button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: PULSE CREATOR + UPDATED SECTIONS */}
          <div className="lg:col-span-8 space-y-10">
            
            <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100">
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex-shrink-0 overflow-hidden border-2 border-white shadow-sm">
                  <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=150" alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-4">
                  <textarea 
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    placeholder="Share your health journey..."
                    className="w-full bg-transparent pt-3 text-gray-800 font-bold text-sm focus:outline-none resize-none min-h-[50px]"
                  />
                  <div className="flex justify-between items-center border-t border-slate-50 pt-4">
                    <div className="flex gap-3">
                      <button className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                          <span className="text-xl font-black">+</span>
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Add Media</span>
                      </button>
                    </div>
                    <button 
                      onClick={handlePulse}
                      disabled={!postText.trim()}
                      className={`px-8 py-3 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${postText.trim() ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'}`}
                    >
                      Pulse →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* UPDATED VISUAL EVIDENCE (3 Posts Layout) */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 px-2">Visual Evidence</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {media.feed.slice(0, 3).map((item) => (
                  <div key={item.id} className="bg-white rounded-[2rem] p-4 shadow-sm border border-slate-100 relative group">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 relative bg-slate-100">
                      <img src={item.type === 'image' ? item.url : item.thumbnail} className="w-full h-full object-cover" alt="" />
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg">
                            <span className="text-white text-xs ml-0.5">▶</span>
                          </div>
                        </div>
                      )}
                      <button onClick={() => removeFeedItem(item.id)} className="absolute top-2 right-2 bg-white/90 text-gray-900 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">✕</button>
                    </div>
                    <p className="text-[11px] font-bold text-gray-800 leading-tight mb-2 italic">"{item.content}"</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Log • {item.date}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* UPDATED NETWORK RESHARES (Dark Theme 2 Posts) */}
            <div className="bg-[#0F172A] p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-5%] opacity-5 text-[180px] font-black text-white italic select-none">RE</div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-8">Network Reshares</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {media.reshares.slice(0, 2).map(share => (
                      <div key={share.id} className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] flex flex-col justify-between">
                         <div>
                            <div className="flex items-center gap-2 mb-4">
                               <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white">R</div>
                               <p className="text-[10px] font-bold text-slate-300 tracking-tight uppercase">Shared from {share.originalAuthor}</p>
                            </div>
                            <p className="text-[12px] text-white font-medium leading-relaxed italic mb-6">"{share.content}"</p>
                         </div>
                         <button 
                           onClick={() => removeReshare(share.id)}
                           className="w-fit text-[9px] font-black text-slate-400 uppercase tracking-widest border border-white/10 px-5 py-2 rounded-full hover:bg-white/10 hover:text-white transition-all"
                         >
                           Remove from Profile —
                         </button>
                      </div>
                    ))}
                  </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
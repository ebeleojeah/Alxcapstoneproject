import React, { useState } from 'react';

const PostModal = ({ isOpen, onClose, post }) => {
  const [liked, setLiked] = useState(false);
  const [shares, setShares] = useState(12);

  if (!isOpen || !post) return null;

  // Check if the post is from a learner or an expert
  const isCommunityStory = post.specialization === 'Community Story';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-950/95 backdrop-blur-2xl transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-6xl h-full max-h-[85vh] rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in fade-in zoom-in duration-300">
        
        {/* Left: Media Area */}
        <div className="flex-1 bg-black flex items-center justify-center relative group">
          {post.type === 'video' ? (
            <div className="w-full h-full flex items-center justify-center bg-slate-900 overflow-hidden">
               <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition cursor-pointer">
                  <span className="text-white text-3xl ml-1">▶</span>
               </div>
            </div>
          ) : (
            <img src={post.url} className="w-full h-full object-contain" alt="Community Content" />
          )}
          <button 
            onClick={onClose} 
            className="absolute top-6 left-6 md:hidden bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md"
          >
            ✕
          </button>
        </div>

        {/* Right: Interaction Area */}
        <div className="w-full md:w-96 flex flex-col bg-white border-l border-gray-100">
          
          {/* Post Header - Dynamically Styled */}
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-3 text-left">
              <img src={post.expertImg} className="w-10 h-10 rounded-full object-cover border-2 border-slate-50 shadow-sm" alt="" />
              <div>
                <p className="font-black text-gray-900 text-sm leading-none mb-1.5">{post.expertName}</p>
                <span className={`text-[8px] px-2 py-1 rounded-full font-black uppercase tracking-widest leading-none inline-block
                  ${isCommunityStory ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                  {post.specialization}
                </span>
              </div>
            </div>
            <button className="text-[10px] font-black text-purple-700 uppercase tracking-[0.1em] hover:text-purple-900 transition">
              Follow
            </button>
          </div>

          {/* Content & Discussion */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700 leading-relaxed italic">
                "{post.caption}"
              </p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                Posted 2 hours ago
              </p>
            </div>

            <div className="pt-6 border-t border-gray-50">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Discussion
                </h4>
                {isCommunityStory && (
                  <span className="text-[9px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md">Peer Support</span>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 shrink-0"></div>
                  <div className="bg-slate-50 p-3 rounded-2xl flex-1">
                    <p className="text-[10px] font-black text-gray-900 uppercase mb-1">User_882</p>
                    <p className="text-xs text-gray-600 leading-tight">Thanks for sharing your journey! This is so inspiring.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Engagement Footer */}
          <div className="p-6 bg-slate-50 border-t border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-6">
                {/* Like */}
                <button 
                  onClick={() => setLiked(!liked)}
                  className="flex flex-col items-center gap-1 group"
                >
                  <span className={`text-2xl transition-all duration-300 ${liked ? 'scale-125 text-rose-500' : 'grayscale opacity-40 group-hover:opacity-100'}`}>
                    {liked ? '❤️' : '🤍'}
                  </span>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">Like</span>
                </button>

                {/* Reshare */}
                <button 
                  onClick={() => setShares(shares + 1)}
                  className="flex flex-col items-center gap-1 group"
                >
                  <span className="text-2xl opacity-40 group-hover:opacity-100 group-hover:rotate-12 transition-all">🔄</span>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">Reshare</span>
                </button>

                {/* Save */}
                <button className="flex flex-col items-center gap-1 group">
                  <span className="text-2xl opacity-40 group-hover:opacity-100 group-hover:-translate-y-1 transition-all">🔖</span>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">Save</span>
                </button>
              </div>
              
              <div className="text-right">
                <p className="text-xs font-black text-gray-900 tabular-nums">{liked ? '2,401' : '2,400'}</p>
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Interactions</p>
              </div>
            </div>

            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Write a message..." 
                className="flex-1 bg-white border border-gray-200 px-5 py-3.5 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-purple-500 font-medium transition-all" 
              />
              <button className="bg-purple-700 text-white px-5 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-purple-100 hover:bg-purple-800 active:scale-95 transition-all">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
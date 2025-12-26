import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Inbox = () => {
  const navigate = useNavigate();
  
  // State Management
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const [composeText, setComposeText] = useState("");

  const messages = [
    { id: 1, sender: "Kofi Arhin", subject: "Protocol Inquiry", preview: "Dr. Sarah, I have a question about the protocol...", time: "2m ago", body: "Hello Dr. Sarah, I've been following the protocol you shared last week. I'm seeing great results but I wanted to ask if I should increase the frequency of the session. Thanks!", image: "https://i.pravatar.cc/100?img=11" },
    { id: 2, sender: "Amara Okafor", subject: "Lab Results", preview: "The results from the lab are ready for review.", time: "1h ago", body: "The clinical lab has uploaded the final reports for the patient group A. Please check your dashboard.", image: "https://i.pravatar.cc/100?img=32" },
    { id: 3, sender: "James Mensah", subject: "Consultation", preview: "Looking to book a private session for next Tuesday.", time: "3h ago", body: "Is there any availability for a 1-on-1 on Tuesday afternoon?", image: "https://i.pravatar.cc/100?img=12" },
  ];

  const handleSelectMessage = (msg) => {
    setShowCompose(false);
    setSelectedMsg(msg);
  };

  const handleStartCompose = () => {
    setSelectedMsg(null);
    setShowCompose(true);
  };

  const handleSendMessage = () => {
    console.log("Protocol Transmitted:", composeText);
    setComposeText("");
    setShowCompose(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col md:flex-row overflow-hidden">
      
      {/* SIDEBAR */}
      <div className="w-full md:w-[400px] border-r border-slate-100 flex flex-col h-screen bg-white relative">
        <div className="p-10 border-b border-slate-50 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase leading-none">Inbox</h1>
            <p className="text-[9px] font-black text-indigo-600 uppercase tracking-widest mt-2">Clinical Communications</p>
          </div>
          <button onClick={() => navigate('/profile')} className="text-xs bg-slate-50 p-3 rounded-2xl hover:bg-slate-100 transition-colors">✕</button>
        </div>
        
        <div className="flex-1 overflow-y-auto pb-32">
          {messages.map(msg => (
            <div 
              key={msg.id} 
              onClick={() => handleSelectMessage(msg)}
              className={`p-8 border-b border-slate-50 cursor-pointer transition-all ${selectedMsg?.id === msg.id ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}
            >
              <div className="flex gap-4 items-center text-left">
                <img src={msg.image} className="w-12 h-12 rounded-2xl object-cover" alt="" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-[11px] font-black text-gray-900 uppercase tracking-tight">{msg.sender}</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase">{msg.time}</p>
                  </div>
                  <p className="text-[10px] font-bold text-indigo-600 uppercase mb-1">{msg.subject}</p>
                  <p className="text-xs text-slate-500 truncate">{msg.preview}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM LEFT SIDEBAR BUTTON */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-50">
          <button 
            onClick={handleStartCompose}
            className={`w-full py-5 rounded-[2rem] flex items-center justify-center gap-3 transition-all ${showCompose ? 'bg-indigo-600 text-white' : 'bg-gray-900 text-white hover:bg-indigo-600'}`}
          >
            <span className="text-lg">✉️</span>
            <span className="text-[11px] font-black uppercase tracking-widest">Send Message</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 bg-slate-50/30 flex flex-col h-screen">
        
        {showCompose ? (
          /* MINIMAL COMPOSE VIEW */
          <div className="flex-1 flex items-center justify-center p-12 bg-white">
            <div className="w-full max-w-xl space-y-6">
              <div className="text-left mb-8">
                <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Draft Message</h2>
                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Secure Clinical Channel</p>
              </div>
              <textarea 
                value={composeText}
                onChange={(e) => setComposeText(e.target.value)}
                placeholder="Type your clinical protocol here..." 
                className="w-full bg-slate-50 px-8 py-8 rounded-[2.5rem] font-bold text-sm outline-none border-2 border-transparent focus:border-indigo-600 transition-all resize-none min-h-[250px]"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!composeText.trim()}
                className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-95 disabled:opacity-50 transition-all"
              >
                Transmit Protocol ⚡️
              </button>
            </div>
          </div>
        ) : selectedMsg ? (
          /* VIEW SELECTED MESSAGE */
          <div className="flex flex-col h-full">
            <div className="p-10 bg-white border-b border-slate-100 flex justify-between items-center shrink-0">
               <div className="flex items-center gap-6">
                 <img src={selectedMsg.image} className="w-16 h-16 rounded-[2rem] border-4 border-white shadow-lg" alt="" />
                 <div className="text-left">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase">{selectedMsg.sender}</h3>
                    <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Active Clinical Log</p>
                 </div>
               </div>
               <button className="bg-slate-900 text-white text-[9px] font-black px-6 py-3 rounded-xl uppercase tracking-widest">Archive</button>
            </div>
            <div className="flex-1 p-12 overflow-y-auto text-left">
              <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 max-w-3xl">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 italic">{selectedMsg.time} via Encrypted Channel</p>
                <p className="text-lg text-gray-700 leading-relaxed font-medium">{selectedMsg.body}</p>
              </div>
            </div>
            <div className="p-10 bg-white border-t border-slate-100">
              <div className="max-w-4xl mx-auto flex gap-4">
                <input type="text" placeholder="Type response..." className="flex-1 bg-slate-50 px-8 py-5 rounded-2xl font-bold text-sm outline-none border-2 border-transparent focus:border-indigo-600 transition-all" />
                <button className="bg-indigo-600 text-white px-10 rounded-2xl font-black text-[10px] uppercase tracking-widest">Reply</button>
              </div>
            </div>
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex-1 flex flex-col items-center justify-center p-20 text-center">
            <div className="w-32 h-32 bg-indigo-50 rounded-[3rem] flex items-center justify-center text-4xl mb-6">✉️</div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Select a Protocol</h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xs font-medium">Choose a message from the sidebar or click "Send Message" to start a new draft.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inbox;
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const cards = [
    { 
      title: "Daily Pulse", 
      content: "Science shows 10 minutes of mindful breathing lowers cortisol by 25%. Try it now.", 
      color: "bg-indigo-50", 
      icon: "💡", 
      link: null 
    },
    { 
      title: "Xynth Sync", 
      content: "Your vitals are looking steady. Log your energy levels for today's win.", 
      color: "bg-slate-100", 
      icon: "📊", 
      link: "/tracker" 
    },
    { 
      title: "The Pulse Feed", 
      content: "80% of your community is talking about 'Mental Resilience' today.", 
      color: "bg-blue-50", 
      icon: "🤝", 
      link: "/pulse" 
    },
    { 
      title: "The Red Line", 
      content: "Connect with a verified health expert instantly. No judgment, just care.", 
      color: "bg-rose-50", 
      icon: "📞", 
      link: "/red-line" 
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-2 gap-12 items-center text-left">
        <div className="space-y-6">
          <div className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest">
            Universal Health Ecosystem
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tighter">
            Health, <span className="text-indigo-600">Verified.</span><br />
            Community, <span className="text-indigo-600">Simplified.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-md leading-relaxed">
            From emergency expert access to anonymous peer support—Xynth is the pulse of modern wellness for every body.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/get-started" className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all">
              Start Journey
            </Link>
            <Link to="/pulse" className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-all">
              View Pulse
            </Link>
          </div>
        </div>

        {/* HERO IMAGE/VIDEO PREVIEW */}
        <div className="relative">
          <Link to="/live" className="relative block aspect-video w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-200 transition-transform hover:scale-[1.01]">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover relative z-0" 
              alt="Xynth Expert"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-10">
              <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center text-white backdrop-blur-md">
                <span className="ml-1 text-2xl">▶</span>
              </div>
            </div>
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow-lg z-20">
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                Live Now
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* DASHBOARD PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-12 pb-24">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase mb-8">Your Xynth Hub</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {cards.map((card, index) => {
            const isLink = !!card.link;
            const CardContent = (
              <div className={`${card.color} p-8 rounded-[2rem] h-full shadow-sm border border-white/50 transition-all duration-300 ${isLink ? 'hover:shadow-xl hover:-translate-y-1 group' : ''}`}>
                <div className="text-4xl mb-6">{card.icon}</div>
                <h3 className="font-black text-gray-900 mb-3 uppercase tracking-tight text-sm">{card.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">{card.content}</p>
                
                {isLink && (
                  <div className="mt-6 pt-4 border-t border-black/5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 group-hover:text-black transition-colors">
                      Access {card.title} →
                    </span>
                  </div>
                )}
              </div>
            );

            return isLink ? (
              <Link key={index} to={card.link} className="block">
                {CardContent}
              </Link>
            ) : (
              <div key={index} className="block cursor-default">
                {CardContent}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
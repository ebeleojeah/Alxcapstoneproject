import React from 'react';
import { Link } from 'react-router-dom';

const AuthEntry = () => {
  // Stable Google Logo URL
  const googleLogo = "https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png";

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans overflow-hidden">
      
      {/* Left Compartment: SIGN UP */}
      <div className="flex-1 bg-gray-900 flex flex-col items-center justify-center p-12 relative group">
        <div className="relative z-10 text-center space-y-6 max-w-sm w-full">
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter leading-none mb-4">New to <br/>Xynth?</h2>
          <p className="text-gray-400 font-medium text-sm mb-8">Join the ecosystem for verified health wisdom.</p>
          
          <div className="space-y-3">
            <Link to="/signup" className="block w-full bg-indigo-600 text-white py-5 rounded-3xl font-black uppercase text-[10px] tracking-[0.3em] shadow-2xl hover:bg-white hover:text-black transition-all">
              Sign up with Email
            </Link>
            
            <button className="flex items-center justify-center gap-3 w-full bg-white/5 border border-white/10 text-white py-5 rounded-3xl font-black uppercase text-[10px] tracking-[0.3em] hover:bg-white/10 transition-all">
              <img src={googleLogo} className="w-6 h-6 object-contain" alt="Google" />
              Sign up with Google
            </button>
          </div>
          
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest pt-4">Takes less than 2 minutes</p>
        </div>
        <div className="absolute inset-0 bg-indigo-600/5 group-hover:bg-indigo-600/10 transition-colors"></div>
      </div>

      {/* Right Compartment: LOGIN */}
      <div className="flex-1 bg-slate-50 flex flex-col items-center justify-center p-12 relative border-l border-slate-200">
        <div className="relative z-10 text-center space-y-6 max-w-sm w-full">
          <h2 className="text-5xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-4">Welcome <br/>Back.</h2>
          <p className="text-gray-500 font-medium text-sm mb-8">Pick up right where you left off.</p>
          
          <div className="space-y-3">
            <Link to="/login" className="block w-full bg-gray-900 text-white py-5 rounded-3xl font-black uppercase text-[10px] tracking-[0.3em] shadow-xl hover:bg-indigo-600 transition-all">
              Login with Email
            </Link>
            
            <button className="flex items-center justify-center gap-3 w-full bg-white border-2 border-slate-100 text-gray-900 py-5 rounded-3xl font-black uppercase text-[10px] tracking-[0.3em] hover:border-indigo-600 transition-all shadow-sm">
              <img src={googleLogo} className="w-6 h-6 object-contain" alt="Google" />
              Login with Google
            </button>
          </div>

          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest pt-4">Access your Pulse</p>
        </div>
      </div>

      {/* Center Branding Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block z-20">
        <div className="bg-white p-6 rounded-full shadow-2xl">
          <h1 className="text-2xl font-black tracking-tighter italic">XY<span className="text-indigo-600">.</span></h1>
        </div>
      </div>
    </div>
  );
};

export default AuthEntry;
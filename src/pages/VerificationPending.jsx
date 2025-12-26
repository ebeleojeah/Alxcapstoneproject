import React from 'react';
import { Link } from 'react-router-dom';

const VerificationPending = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md space-y-8">
        <div className="relative inline-block">
          <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
            <span className="text-4xl animate-pulse">🛡️</span>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full shadow-lg">
            <span className="text-xs">✓</span>
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Verification <br/>Underway</h1>
          <p className="text-gray-500 font-medium">
            To ensure Xynth remains a zero-quack zone, our medical board manually reviews all expert credentials.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
          <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-2">What happens next?</p>
          <p className="text-xs text-gray-500 leading-relaxed font-bold">
            1. License validation against global registries.<br/>
            2. Institutional background check.<br/>
            3. Final approval (approx. 24 hours).
          </p>
        </div>

        <Link to="/pulse" className="block text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">
          Browse the Feed in the meantime →
        </Link>
      </div>
    </div>
  );
};

export default VerificationPending;
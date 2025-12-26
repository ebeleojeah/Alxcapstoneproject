import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Logic simulation
  const isLoggedIn = true; 
  const isExpert = true;
  const isVerified = true; 

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm sticky top-0 z-50 font-sans">
      <Link to="/" className="text-2xl font-black text-purple-700 tracking-tighter uppercase">
        VivaVoce
      </Link>
      
      <div className="hidden md:flex space-x-8 font-bold text-gray-500 text-sm uppercase tracking-widest">
        <Link to="/" className="hover:text-purple-700 transition">Education</Link>
        <Link to="/" className="hover:text-purple-700 transition">Rights</Link>
        <Link to="/live" className="text-rose-600 flex items-center gap-2">
          <span className="w-2 h-2 bg-rose-600 rounded-full animate-pulse"></span>
          Live Discovery
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            {isExpert && (
              <Link 
                to={isVerified ? "/live" : "/verify-expert"}
                className={`hidden lg:flex items-center gap-2 px-5 py-2 rounded-full font-black text-[10px] uppercase tracking-widest transition border
                  ${isVerified 
                    ? 'bg-rose-600 text-white border-transparent hover:bg-rose-700 shadow-lg shadow-rose-100' 
                    : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'}`}
              >
                <span className={`w-2 h-2 rounded-full ${isVerified ? 'bg-white animate-pulse' : 'bg-gray-400'}`}></span>
                Go Live
              </Link>
            )}

            <Link to={isExpert ? "/dashboard" : "/profile"} className="relative group">
              <div className="w-10 h-10 bg-purple-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center font-bold text-purple-700 text-xs group-hover:border-purple-200 transition">
                JD
              </div>
              {isExpert && (
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[8px]
                  ${isVerified ? 'bg-blue-500 text-white' : 'bg-amber-400 text-white'}`}>
                  {isVerified ? '🛡️' : '⌛'}
                </div>
              )}
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="text-purple-700 font-bold text-sm hover:text-purple-900 transition">Log in</Link>
            <Link to="/signup" className="bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition shadow-md font-bold text-sm">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
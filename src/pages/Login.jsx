import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // LOGIC: In a real app, you'd check the database for the user's role.
    // For now, we'll simulate an Expert login if the email contains 'expert'
    if (email.toLowerCase().includes('expert')) {
      navigate('/dashboard');
    } else {
      navigate('/live');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-[4rem] shadow-2xl shadow-slate-200 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Visual/Inspiration */}
        <div className="md:w-1/2 bg-gray-900 p-16 flex flex-col justify-between text-left relative overflow-hidden">
          <div className="relative z-10">
            <Link to="/" className="text-xl font-black tracking-tighter text-white mb-20 block">
              VIVA<span className="text-purple-500">HEALTH</span>
            </Link>
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase leading-none mb-6">
              Welcome <br/> Back to <br/> Vitality.
            </h2>
            <p className="text-gray-400 font-medium text-sm max-w-xs leading-relaxed">
              Your personalized health journey and expert community are waiting for you.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-4">
            <div className="flex -space-x-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-4 border-gray-900 bg-slate-700"></div>
              ))}
            </div>
            <p className="text-[9px] font-black text-white uppercase tracking-widest">Joined by 12k+ others</p>
          </div>

          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 p-12 md:p-20 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full space-y-10">
            <div className="text-left">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Login</h3>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-2">Enter your credentials</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2 text-left">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-purple-100 focus:bg-white rounded-3xl px-6 py-4 outline-none transition-all font-bold text-sm"
                  placeholder="name@email.com"
                />
              </div>

              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center px-4">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Password</label>
                  <button type="button" className="text-[9px] font-black text-purple-600 uppercase tracking-widest">Forgot?</button>
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-purple-100 focus:bg-white rounded-3xl px-6 py-4 outline-none transition-all font-bold text-sm"
                  placeholder="••••••••"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-gray-900 text-white py-5 rounded-3xl font-black uppercase text-[10px] tracking-[0.3em] shadow-xl shadow-gray-200 hover:bg-black active:scale-95 transition-all"
              >
                Sign In
              </button>
            </form>

            <div className="pt-6 border-t border-gray-100">
              <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                New to VivaHealth? <Link to="/signup" className="text-purple-700 hover:underline ml-1">Create Account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
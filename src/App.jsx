import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';

// Page Imports
import Home from './pages/Home';
import AuthEntry from './pages/AuthEntry';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import LiveStream from './pages/LiveStream';
import XynthPulse from './pages/XynthPulse';
import VerificationPending from './pages/VerificationPending';
import ExpertDashboard from './pages/ExpertDashboard';
import EditProfile from './pages/EditProfile';
import PublicProfile from './pages/PublicProfile';
import InterestSelection from './pages/InterestSelection';
import PodLab from './pages/PodLab';
import HealthTracker from './pages/HealthTracker';
import RedLine from './pages/RedLine';
import Inbox from './pages/Inbox';

// Component Imports
import XynthLab from './components/XynthLab';

// Unified Global Navbar Component
const Navbar = ({ onOpenLab }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const hideNavbarRoutes = [
    '/interests', '/signup', '/login', '/get-started', 
    '/verify-expert', '/red-line', '/inbox'
  ];

  if (hideNavbarRoutes.includes(location.pathname)) return null;

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Pulse', path: '/pulse' },
    { name: 'PodLab', path: '/podcasts' },
    { name: 'Sync', path: '/tracker' },
    { name: 'Guardian', path: '/dashboard' },
  ];

  return (
    <>
      <nav className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-[100]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Brand */}
          <Link to="/" className="text-2xl font-black tracking-tighter text-gray-900 group">
            XYNTH<span className="text-indigo-600 group-hover:text-indigo-400 transition-colors">.</span>
          </Link>

          {/* Desktop & Mobile Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            
            {/* The Lab Pill */}
            <button 
              onClick={onOpenLab}
              className="flex items-center gap-2 md:gap-3 bg-[#0F172A] text-white px-4 md:px-6 py-2.5 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-indigo-100"
            >
              <span className="text-emerald-400 text-sm">🧪</span>
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">The Lab</span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 px-4 border-r border-slate-100">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isActive(link.path) ? 'text-indigo-600' : 'text-slate-400 hover:text-gray-900'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Profile & Hamburger */}
            <div className="flex items-center gap-3">
              <Link to="/profile" className="hidden sm:flex items-center gap-3 pl-2 group">
                <div className="text-right">
                  <p className="text-[9px] font-black text-gray-900 uppercase leading-none mb-1">My Xynth</p>
                  <p className="text-[8px] font-bold text-indigo-500 uppercase tracking-widest leading-none">Active</p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-slate-100 overflow-hidden border-2 border-white shadow-sm">
                  <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=150&h=150" alt="" className="w-full h-full object-cover" />
                </div>
              </Link>

              {/* Hamburger Toggle */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5 bg-slate-50 rounded-2xl"
              >
                <div className={`h-0.5 bg-gray-900 transition-all duration-300 ${isMobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-5'}`} />
                <div className={`h-0.5 bg-gray-900 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'w-5'}`} />
                <div className={`h-0.5 bg-gray-900 transition-all duration-300 ${isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-5'}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE OVERLAY MENU - Optimized for fit */}
      <div className={`
        fixed inset-0 z-[90] bg-white transition-all duration-500 ease-in-out lg:hidden
        ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}
      `}>
        <div className="h-full flex flex-col px-8 pt-24 pb-8">
          {/* Scaled down nav links */}
          <div className="space-y-4">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-3xl font-black text-gray-900 uppercase tracking-tighter italic hover:text-indigo-600 transition-all"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Compact Profile Section */}
          <div className="mt-auto space-y-6">
            <Link 
              to="/profile" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-3xl border border-slate-100"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm">JD</div>
              <div>
                <p className="font-black uppercase text-[11px] tracking-wider text-gray-900">John Doe</p>
                <p className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest">Expert Account</p>
              </div>
            </Link>
            <div className="text-center">
              <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">Xynth Ecosystem v1.0.4</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

function App() {
  const [isLabOpen, setIsLabOpen] = useState(false);
  const toggleLab = () => setIsLabOpen(!isLabOpen);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900">
        <Navbar onOpenLab={toggleLab} />
        <XynthLab isOpen={isLabOpen} onClose={() => setIsLabOpen(false)} />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/get-started" element={<AuthEntry />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify-expert" element={<VerificationPending />} />
            <Route path="/interests" element={<InterestSelection />} />
            <Route path="/live" element={<LiveStream />} />
            <Route path="/pulse" element={<XynthPulse onOpenLab={toggleLab} />} />
            <Route path="/podcasts" element={<PodLab onOpenLab={toggleLab} />} />
            <Route path="/tracker" element={<HealthTracker onOpenLab={toggleLab} />} />
            <Route path="/red-line" element={<RedLine />} />
            <Route path="/dashboard" element={<ExpertDashboard />} />
            <Route path="/profile" element={<EditProfile onOpenLab={toggleLab} />} />
            <Route path="/user/:id" element={<PublicProfile />} />
            <Route path="/inbox" element={<Inbox />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
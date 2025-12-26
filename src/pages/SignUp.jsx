import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const SignUp = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Basics, 2: Role & Gender, 3: Guardian Verification
  
  // Stable Google Logo URL
  const googleLogo = "https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png";

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    gender: '', // Male or Female only
    role: '',   // 'pioneer' or 'expert'
    specialty: '',
    licenseNumber: '',
    institution: ''
  });

  const handleNext = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email) return alert("Please fill in basics.");
      setStep(2);
    } 
    else if (step === 2) {
      if (!formData.role || !formData.gender) return alert("Please select your role and gender.");
      
      // Pioneers go straight to interest selection
      if (formData.role === 'pioneer') {
        navigate('/interests');
      } 
      // Experts must provide credentials first
      else if (formData.role === 'expert') {
        setStep(3);
      }
    } 
    else if (step === 3) {
      // Expert finishes and goes to Dashboard
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans overflow-hidden">
      
      {/* LEFT SIDE: IMMERSIVE BRANDING */}
      <div className="hidden md:flex md:w-5/12 bg-gray-900 p-20 flex-col justify-between relative overflow-hidden text-left">
        <div className="relative z-10">
          <Link to="/" className="text-white text-4xl font-black tracking-tighter uppercase">
            XYNTH<span className="text-indigo-500">.</span>
          </Link>
          <div className="mt-20 space-y-6">
            <h2 className="text-5xl font-black text-white leading-none uppercase tracking-tighter">
              {step === 1 && "Create your Profile."}
              {step === 2 && "Define your Status."}
              {step === 3 && "Verify Authority."}
            </h2>
            <p className="text-gray-400 text-lg font-medium max-w-xs">
              {step === 1 && "Join the most elite verified health ecosystem."}
              {step === 2 && "Are you exploring your health or guarding the community?"}
              {step === 3 && "Manual vetting ensures Xynth remains quack-free."}
            </p>
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div className="relative z-10 flex gap-4">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`h-1.5 w-16 rounded-full transition-all duration-500 ${step >= i ? 'bg-indigo-500' : 'bg-gray-800'}`} 
            />
          ))}
        </div>
        
        {/* BACKGROUND GLOW */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full"></div>
      </div>

      {/* RIGHT SIDE: INTERACTIVE FORM */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-24 bg-slate-50/30">
        <div className="w-full max-w-md space-y-8">

          {/* STEP 1: BASICS */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 text-left">
              <div>
                <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Join Xynth</h3>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Identity Details</p>
              </div>

              <button className="flex items-center justify-center gap-3 w-full bg-white border-2 border-slate-100 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:border-indigo-500 transition-all shadow-sm">
                <img src={googleLogo} className="w-5 h-5 object-contain" alt="" />
                Sign up with Google
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-200"></span>
                </div>
                <div className="relative flex justify-center text-[10px] font-black uppercase">
                  <span className="bg-slate-50/50 px-4 text-gray-400 tracking-widest">Or Secure Email</span>
                </div>
              </div>

              <input 
                type="text" 
                placeholder="Full Name" 
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-bold placeholder:text-slate-300" 
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-bold placeholder:text-slate-300" 
              />
              <input 
                type="password" 
                placeholder="Password" 
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-bold placeholder:text-slate-300" 
              />

              <button onClick={handleNext} className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] shadow-xl hover:bg-black transition-all">
                Continue Setup
              </button>
            </div>
          )}

          {/* STEP 2: ROLE & GENDER */}
          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left">
              <div>
                <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Your Role</h3>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Differentiating the Ecosystem</p>
              </div>

              {/* ROLE SELECTION */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setFormData({...formData, role: 'pioneer'})}
                  className={`p-6 rounded-3xl border-2 text-left transition-all ${formData.role === 'pioneer' ? 'border-indigo-600 bg-indigo-50 shadow-md' : 'border-slate-100 bg-white'}`}
                >
                  <span className="text-2xl mb-2 block">🚀</span>
                  <p className="font-black uppercase text-[10px] text-gray-900 tracking-tight">Xynth Pioneer</p>
                  <p className="text-[8px] text-gray-500 font-bold mt-1 leading-relaxed">I want to track my journey and share experiences.</p>
                </button>
                <button 
                  onClick={() => setFormData({...formData, role: 'expert'})}
                  className={`p-6 rounded-3xl border-2 text-left transition-all ${formData.role === 'expert' ? 'border-indigo-600 bg-indigo-50 shadow-md' : 'border-slate-100 bg-white'}`}
                >
                  <span className="text-2xl mb-2 block">🛡️</span>
                  <p className="font-black uppercase text-[10px] text-gray-900 tracking-tight">Health Guardian</p>
                  <p className="text-[8px] text-gray-500 font-bold mt-1 leading-relaxed">I am a verified professional here to lead.</p>
                </button>
              </div>

              {/* GENDER SELECTION */}
              <div className="space-y-4">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Gender Identification</p>
                <div className="flex gap-4">
                  {['Male', 'Female'].map(g => (
                    <button 
                      key={g}
                      onClick={() => setFormData({...formData, gender: g.toLowerCase()})}
                      className={`flex-1 py-4 rounded-2xl font-black uppercase text-[10px] border-2 transition-all ${formData.gender === g.toLowerCase() ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' : 'bg-white text-gray-400 border-slate-100'}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={handleNext} className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] shadow-xl">
                {formData.role === 'expert' ? 'Enter Credentials' : 'Start My Journey'}
              </button>
            </div>
          )}

          {/* STEP 3: GUARDIAN VERIFICATION */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 text-left">
              <div>
                <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Verification</h3>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Required for Livestream Privileges</p>
              </div>

              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Medical Specialty" 
                  onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                  className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-bold" 
                />
                <input 
                  type="text" 
                  placeholder="Medical License Number" 
                  onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                  className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-bold" 
                />
                <input 
                  type="text" 
                  placeholder="Current Hospital/Clinic" 
                  onChange={(e) => setFormData({...formData, institution: e.target.value})}
                  className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-bold" 
                />
                
                <div className="p-8 border-2 border-dashed border-indigo-200 rounded-3xl bg-indigo-50/30 text-center hover:bg-indigo-50 transition-all cursor-pointer">
                  <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Upload Practitioner ID</p>
                  <p className="text-[8px] text-indigo-400 font-bold mt-1">PDF, JPG, or PNG (Max 5MB)</p>
                </div>
              </div>

              <button onClick={handleNext} className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] shadow-xl">
                Complete Registration
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignUp;
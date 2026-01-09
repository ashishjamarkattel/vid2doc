import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck, LogIn, UserPlus } from 'lucide-react';

const LoginModal = ({ isOpen, onClose, onGoogleLogin, initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode);
  const isSignup = mode === 'signup';

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4" 
      onClick={onClose}
    >
      <div 
        className="bg-white p-8 max-w-sm w-full relative border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Sticker Style */}
        <button 
          className="absolute -top-4 -right-4 text-black bg-yellow-400 border-4 border-black rounded-full p-2 hover:rotate-90 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px]" 
          onClick={onClose}
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center">
          {/* Dynamic Badge */}
          <div className={`inline-block p-4 border-4 border-black rounded-2xl mb-6 -rotate-3 transition-colors ${isSignup ? 'bg-pink-200' : 'bg-blue-200'}`}>
            {isSignup ? <UserPlus className="w-10 h-10" /> : <LogIn className="w-10 h-10" />}
          </div>

          <h3 className="text-3xl font-black text-black mb-2 uppercase tracking-tighter italic">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h3>
          
          <p className="text-black font-bold opacity-60 mb-8 uppercase text-xs tracking-widest leading-tight">
            {isSignup ? "Start your 14-day free trial" : "Jump back into your docs"}
          </p>

          {/* THE MAIN GOOGLE BUTTON */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onGoogleLogin();
            }}
            className="group w-full flex items-center justify-center gap-4 py-4 border-4 border-black rounded-2xl bg-white text-black hover:bg-yellow-300 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all mb-6"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="google"
              className="w-6 h-6 group-hover:scale-110 transition-transform"
            />
            <span className="font-black text-lg uppercase tracking-tight">Continue with Google</span>
          </button>

          {/* Security Signal */}
          <div className="flex items-center justify-center gap-2 text-[10px] font-black text-black/40 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure Enterprise SSO</span>
          </div>

          {/* Mode Switcher */}
          <div className="mt-8 pt-6 border-t-4 border-dashed border-black/10">
            <p className="text-sm font-bold text-black">
              {isSignup ? "Already have an account?" : "New to DocGenie?"}
              <button 
                type="button"
                className="ml-2 text-red-500 underline decoration-2 underline-offset-4 font-black hover:text-black transition-colors uppercase text-xs"
                onClick={() => setMode(isSignup ? 'login' : 'signup')}
              >
                {isSignup ? "Log In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
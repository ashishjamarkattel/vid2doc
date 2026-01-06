import React from 'react';
import { X, Smile, ArrowRight } from 'lucide-react';
import { StyledButton } from '../common';

const SignupModal = ({ isOpen, onClose, onLoginClick, onSignupSuccess }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[100] p-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full relative border-4 border-black" onClick={(e) => e.stopPropagation()}>
        <button className="absolute top-3 right-3 text-black hover:text-red-500 border-2 border-black rounded-full p-1 bg-yellow-300" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>
        <div className="text-center">
          <Smile className="w-10 h-10 text-red-500 mx-auto mb-4 border-2 border-black rounded-full p-1 bg-pink-200" />
          <h3 className="text-2xl font-bold text-black mb-2">Join DocGenie</h3>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSignupSuccess(); }}>
            <input type="email" placeholder="Work Email" required className="w-full px-4 py-3 border-4 border-black rounded-lg bg-gray-50 focus:ring-2 focus:ring-red-500"/>
            <StyledButton type="submit" primary={true} icon={ArrowRight}>CREATE ACCOUNT</StyledButton>
          </form>
          <p className="mt-6 text-sm text-black">
            Already have an account?{' '}
            <button type="button" onClick={onLoginClick} className="font-bold text-red-500 border-b-2 border-red-500">
              Log In here.
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;


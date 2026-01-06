import React from 'react';
import { X, LogIn } from 'lucide-react';
import { StyledButton } from '../common';

const LoginModal = ({ isOpen, onClose, onSignupClick, onLoginSuccess, onGoogleLogin }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[100] p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full relative border-4 border-black"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-3 right-3 text-black hover:text-red-500 border-2 border-black rounded-full p-1 bg-yellow-300"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <LogIn className="w-10 h-10 text-red-500 mx-auto mb-4 border-2 border-black rounded-full p-1 bg-blue-200" />
          <h3 className="text-2xl font-bold text-black mb-2">Welcome Back</h3>

          {/* GOOGLE LOGIN */}
          <button
            type="button"
            onClick={onGoogleLogin}
            className="w-full flex items-center justify-center gap-3 py-3 border-4 border-black rounded-lg bg-white text-black hover:bg-gray-100 mb-4"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="google"
              className="w-5 h-5"
            />
            <span className="font-semibold">Continue with Google</span>
          </button>

          {/* DIVIDER */}
          <div className="flex items-center my-4">
            <span className="flex-grow border-t border-black"></span>
            <span className="mx-3 text-black text-sm font-semibold">OR</span>
            <span className="flex-grow border-t border-black"></span>
          </div>

          {/* LOGIN FORM */}
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              onLoginSuccess();
            }}
          >
            <input
              type="email"
              placeholder="Work Email"
              required
              className="w-full px-4 py-3 border-4 border-black rounded-lg bg-gray-50 focus:ring-2 focus:ring-red-500"
            />

            {/* PASSWORD FIELD */}
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full px-4 py-3 border-4 border-black rounded-lg bg-gray-50 focus:ring-2 focus:ring-red-500"
            />

            <StyledButton type="submit" primary={true} icon={LogIn}>
              LOG IN
            </StyledButton>
          </form>

          <p className="mt-6 text-sm text-black">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onSignupClick}
              className="font-bold text-red-500 border-b-2 border-red-500"
            >
              Sign Up here.
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;

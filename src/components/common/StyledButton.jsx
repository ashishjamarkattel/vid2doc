import React from 'react';

const StyledButton = ({ children, primary = true, onClick, type = 'button', disabled = false, icon: Icon = null }) => (
  <button
    onClick={onClick}
    type={type}
    disabled={disabled}
    className={`
      flex items-center justify-center space-x-2 px-6 py-3 font-extrabold text-lg
      border-4 border-black rounded-full shadow-none
      transition duration-150 transform active:scale-[0.98]
      focus:outline-none focus:ring-4 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed
      ${primary 
        ? 'bg-red-500 text-white hover:bg-red-600' 
        : 'bg-yellow-300 text-black hover:bg-yellow-400'
      }
      ${!disabled ? 'hover:scale-[1.03]' : ''}
    `}
  >
    {Icon && <Icon className="w-5 h-5" />}
    <span>{children}</span>
  </button>
);

export default StyledButton;


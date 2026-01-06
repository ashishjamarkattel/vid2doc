import React from 'react';

const SketchBox = ({ children, colorClass = 'bg-white', className = '', onClick = () => {}, isButton = false }) => (
  <div 
    className={`relative ${className} ${isButton ? 'cursor-pointer hover:scale-[1.01] transition-transform duration-150 active:scale-[0.99]' : 'cursor-default'}`}
    onClick={onClick}
  >
    {/* Absolute div for the thick, offset shadow */}
    <div className="absolute inset-0 bg-black rounded-xl transform translate-x-2 translate-y-2 border-4 border-black -z-10"></div>
    
    {/* Inner content box with thick border */}
    <div className={`p-6 border-4 border-black rounded-xl ${colorClass} relative z-0 h-full`}>
      {children}
    </div>
  </div>
);

export default SketchBox;


import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { SketchBox, StyledButton } from '../common';

const PricingCard = ({ title, price, features, primary, onSignupClick }) => {
  return (
    <div className="h-full group">
      <div 
        className={`h-full flex flex-col p-8 border-2 border-black rounded-2xl transition-all duration-300 ${
          primary 
          ? 'bg-black text-white shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] ring-4 ring-black ring-offset-2' 
          : 'bg-white text-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'
        }`}
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold uppercase tracking-widest opacity-80">{title}</h3>
            {primary && <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400" />}
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-black">{price}</span>
            {price !== 'Custom' && <span className="text-sm font-medium opacity-60">/mo</span>}
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-10 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <Check className={`w-5 h-5 flex-shrink-0 ${primary ? 'text-green-400' : 'text-green-600'}`} />
              <span className="font-medium">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Button */}
        <button 
          onClick={onSignupClick}
          className={`w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${
            primary 
            ? 'bg-white text-black hover:bg-gray-100' 
            : 'bg-black text-white hover:bg-gray-800 shadow-lg'
          }`}
        >
          {primary ? "Get Started" : "Choose Plan"}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default PricingCard;
import React from 'react';
import { CheckCircle, Sparkles, ArrowRight } from 'lucide-react';
import { SketchBox, StyledButton } from '../common';

const PricingCard = ({ title, price, features, primary, onSignupClick }) => (
  <SketchBox colorClass={primary ? 'bg-red-200' : 'bg-white'} className="h-full" isButton={false}>
    <h3 className="text-3xl font-extrabold text-black mb-2">{title}</h3>
    <p className="text-5xl font-extrabold text-black mb-4 border-b-4 border-black pb-4">
      {price}
      {title !== 'Enterprise' && <span className="text-lg font-semibold text-gray-700 ml-1">/ user / month</span>}
    </p>
    <ul className="space-y-3 pt-4 text-black text-lg">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1 mr-2" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    
    <div className="mt-8">
      <StyledButton primary={primary} onClick={onSignupClick} icon={primary ? Sparkles : ArrowRight}>
        {primary ? "Start Free Trial" : "Choose Plan"}
      </StyledButton>
    </div>
  </SketchBox>
);

export default PricingCard;


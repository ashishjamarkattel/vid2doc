import React from 'react';
import { Camera, Zap } from 'lucide-react';
import { SketchBox, StyledButton, TitleAccent } from '../common';

const CaptureCallout = ({ onSignupClick }) => (
  <section id="capture" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-3xl font-extrabold text-black mb-8">
      See the Magic: <TitleAccent>Start a Capture</TitleAccent>
    </h2>
    {/* Mock Application Window (Moved from Hero) */}
    <SketchBox colorClass="bg-white" className="max-w-4xl mx-auto text-left">
      <h3 className="text-lg font-bold mb-4 border-b-2 border-black pb-2 flex items-center justify-between">
        <span className="flex items-center"><Camera className="w-5 h-5 mr-2" /> Documentation Capture Wizard</span>
        {/* Window controls */}
        <span className="flex space-x-2">
          <span className="w-4 h-4 bg-red-400 border-2 border-black rounded-full"></span>
          <span className="w-4 h-4 bg-yellow-400 border-2 border-black rounded-full"></span>
          <span className="w-4 h-4 bg-green-400 border-2 border-black rounded-full"></span>
        </span>
      </h3>
      
      <div className="pt-4 flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        {/* Both buttons now trigger the signup modal when logged out */}
        <StyledButton onClick={onSignupClick} primary={true} icon={Zap}>
          START CAPTURE
        </StyledButton>
        <StyledButton onClick={onSignupClick} primary={false}>
          Browse Existing Docs
        </StyledButton>
      </div>
    </SketchBox>
  </section>
);

export default CaptureCallout;


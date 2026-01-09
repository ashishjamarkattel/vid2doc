import React from 'react';
import { Camera, Zap, MousePointer2, ListChecks } from 'lucide-react';
import { SketchBox, StyledButton, TitleAccent } from '../common';

const styles = {
  section: "py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
  heading: "text-3xl md:text-4xl font-extrabold text-black mb-10 tracking-tight",
  windowHeader: "text-sm md:text-lg font-bold mb-4 border-b-4 border-black pb-3 flex items-center justify-between bg-gray-50 -mx-6 -mt-6 p-4 rounded-t-xl",
  mockContent: "bg-gray-50 border-2 border-dashed border-black/20 rounded-lg p-8 mb-8 flex flex-col items-center justify-center min-h-[200px] transition-all hover:bg-yellow-50/50",
  buttonContainer: "flex flex-col sm:flex-row justify-center items-center gap-4"
};

const CaptureCallout = ({ onSignupClick }) => (
  <section id="capture" className={styles.section}>
    <h2 className={styles.heading}>
      See the Magic: <TitleAccent>Start a Capture</TitleAccent>
    </h2>

    <SketchBox colorClass="bg-white" className="max-w-4xl mx-auto text-left overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      {/* 1. Enhanced Window Header */}
      <div className={styles.windowHeader}>
        <div className="flex items-center gap-2">
          <div className="bg-black p-1 rounded">
            <Camera className="w-4 h-4 text-white" />
          </div>
          <span className="uppercase tracking-widest text-xs font-black">Docs_Engine_v1.0</span>
        </div>
        
        {/* Window controls with better spacing */}
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-400 border-2 border-black rounded-full" />
          <div className="w-3 h-3 bg-yellow-400 border-2 border-black rounded-full" />
          <div className="w-3 h-3 bg-green-400 border-2 border-black rounded-full" />
        </div>
      </div>

      {/* 2. Mock "Workspace" Area - Shows the user what they're getting */}
      <div className={styles.mockContent}>
        <div className="relative">
             <MousePointer2 className="w-8 h-8 text-black mb-2 animate-bounce" />
             <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
        </div>
        <p className="font-bold text-gray-500 text-center uppercase tracking-tighter">
          Ready to record your workflow...
        </p>
        <div className="mt-4 flex gap-2">
            {[1, 2, 3].map(i => (
                <div key={i} className="h-2 w-12 bg-black/10 rounded-full" />
            ))}
        </div>
      </div>
      
      {/* 3. Action Buttons */}
      <div className={styles.buttonContainer}>
        <StyledButton 
          onClick={onSignupClick} 
          primary={true} 
          icon={Zap}
          className="w-full sm:w-auto hover:translate-y-[-4px] active:translate-y-0 transition-all"
        >
          START CAPTURE
        </StyledButton>
        
        <StyledButton 
          onClick={onSignupClick} 
          primary={false}
          icon={ListChecks}
          className="w-full sm:w-auto"
        >
          Browse Existing Docs
        </StyledButton>
      </div>

      {/* 4. Small Footer detail */}
      <p className="text-center mt-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
        No extension required • Works in browser
      </p>
    </SketchBox>
  </section>
);

export default CaptureCallout;
import React from 'react';
import { CheckCircle, ArrowRight, Star } from 'lucide-react';
import { SketchBox, StyledButton, TitleAccent } from '../common';

const styles = {
  // 1. Added more padding to the section so the shadow doesn't hit the screen edge
  section: "py-24 md:py-36 max-w-6xl mx-auto px-8 sm:px-12",
  
  // 2. REMOVED overflow-hidden so the badge can "float" outside the box
  container: "text-center p-8 md:p-16 relative shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] border-4 border-black rounded-3xl",
  
  heading: "text-4xl sm:text-6xl font-black text-black mb-6 leading-tight uppercase tracking-tighter",
  subtext: "text-xl md:text-2xl text-black/80 mb-10 max-w-2xl mx-auto font-medium",
  footerNote: "mt-6 flex flex-wrap justify-center gap-6 text-sm font-bold uppercase tracking-widest text-black/70"
};

const CTABanner = ({ onSignupClick }) => (
  <section className={styles.section}>
    <SketchBox colorClass="bg-[#f08078]" className={styles.container} isButton={false}>
      
      {/* 3. FIXED BADGE: Positioned to overlap the border slightly */}
      <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 bg-yellow-300 border-2 border-black px-4 py-2 rounded-lg font-black text-sm rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
        14 DAYS FREE!
      </div>

      <h2 className={styles.heading}>
        READY TO <br/>
        {/* 4. FIXED HIGHLIGHT: Specifically wrapping TRANSFORM */}
        <span className="bg-yellow-300 px-4 py-1 border-2 border-black inline-block -rotate-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          TRANSFORM
        </span> <br/>
        YOUR DOCS?
      </h2>
      
      <p className={styles.subtext}>
        Join 2,000+ teams who have stopped writing manuals and started recording them.
      </p>

      <div className="flex flex-col items-center gap-4">
        {/* Button with a solid border to match the theme */}
        <button 
          onClick={onSignupClick}
          className="flex items-center gap-2 bg-[#f08078] border-4 border-black text-white px-8 py-4 rounded-full font-black text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
        >
          <ArrowRight className="w-6 h-6" /> START FREE TRIAL TODAY
        </button>
        
        <div className={styles.footerNote}>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-black" /> NO CREDIT CARD REQUIRED
          </span>
          <span className="flex items-center gap-2 text-black">
             <Star className="w-5 h-5 fill-yellow-300" /> CANCEL ANYTIME
          </span>
        </div>
      </div>
    </SketchBox>
  </section>
);

export default CTABanner;
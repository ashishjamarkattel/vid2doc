import React from 'react';
import { CheckCircle } from 'lucide-react';
import { SketchBox, StyledButton, TitleAccent } from '../common';

const CTABanner = ({ onSignupClick }) => (
  <section className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <SketchBox colorClass="bg-red-400" className="text-center" isButton={false}>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-black mb-4">
        READY TO <TitleAccent>TRANSFORM</TitleAccent> YOUR DOCS?
      </h2>
      <p className="text-xl text-black mb-8">
        Start your 14-day trial and never write a step-by-step guide manually again.
      </p>
      <StyledButton onClick={onSignupClick} primary={true} icon={CheckCircle}>
        START FREE TRIAL TODAY
      </StyledButton>
    </SketchBox>
  </section>
);

export default CTABanner;


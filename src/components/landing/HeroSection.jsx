import React from 'react';
import { TitleAccent } from '../common';

const HeroSection = () => (
  <section className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-black mb-10 leading-snug">
      CREATE <TitleAccent>BEAUTIFUL DOCS</TitleAccent> IN SECONDS
    </h1>
    <p className="text-xl sm:text-2xl text-black mb-12 max-w-4xl mx-auto border-4 border-black p-4 bg-white rounded-xl">
      Turn **any app walkthrough** into beautiful, step-by-step technical documentation in minutes.
    </p>
  </section>
);

export default HeroSection;


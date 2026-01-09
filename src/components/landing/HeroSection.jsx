import React from 'react';
import { TitleAccent } from '../common';

const styles = {
  section: "relative py-1 md:py-25 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
  heading: "text-4xl sm:text-6xl lg:text-7xl font-extrabold text-black mb-10 leading-tight",
  // Added a slight "pop" to the box with a neo-brutalist shadow
  description: "text-xl sm:text-2xl text-black mb-12 max-w-4xl mx-auto border-4 border-black p-6 bg-white rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
  cta: "px-10 py-4 bg-black text-white font-bold rounded-xl hover:scale-105 transition-transform text-xl"
};

const HeroSection = () => (
  <section className={styles.section}>
    <h1 className={styles.heading}>
      CREATE <TitleAccent>BEAUTIFUL DOCS</TitleAccent> IN SECONDS
    </h1>
    
    <p className={styles.description}>
      Turn{" "}
      {/* The Highlighted Span */}
      <span className="bg-yellow-400 px-2 py-1 rounded-md inline-block transform -rotate-1">
        any app walkthrough
      </span>{" "}
      into beautiful, step-by-step technical documentation in minutes.
    </p>

    {/* <button className={styles.cta}>
      Get Started — It's Free
    </button> */}
  </section>
);

export default HeroSection;
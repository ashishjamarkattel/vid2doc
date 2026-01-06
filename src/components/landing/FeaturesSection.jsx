import React from 'react';
import { SketchBox, TitleAccent } from '../common';

const FeaturesSection = () => (
  <section id="features" className="py-20 md:py-28 bg-green-200 border-y-4 border-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-extrabold text-center text-black mb-4">
        DOCUMENTATION <TitleAccent>THAT LOOKS LIKE YOU</TitleAccent>
      </h2>
      <p className="text-xl text-center text-black mb-16 max-w-2xl mx-auto">
        We extract the steps, you own the style and the content.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        <SketchBox colorClass="bg-pink-200" isButton={false}>
          <div className="flex items-center mb-3">
            <span className="text-2xl font-extrabold text-black mr-2">1.</span>
            <h3 className="text-xl font-bold text-black">Auto-Step Generation</h3>
          </div>
          <p className="text-black">
            Record clicks, forms, and scrolls. Our AI turns raw actions into concise, numbered steps with precise element identification.
          </p>
        </SketchBox>
        <SketchBox colorClass="bg-blue-200" isButton={false}>
          <div className="flex items-center mb-3">
            <span className="text-2xl font-extrabold text-black mr-2">2.</span>
            <h3 className="text-xl font-bold text-black">Integrated Editor</h3>
          </div>
          <p className="text-black">
            Instantly adjust generated text, crop screenshots, add annotations, or swap elements without ever leaving the document view.
          </p>
        </SketchBox>
        <SketchBox colorClass="bg-yellow-200" isButton={false}>
          <div className="flex items-center mb-3">
            <span className="text-2xl font-extrabold text-black mr-2">3.</span>
            <h3 className="text-xl font-bold text-black">One-Click Publishing</h3>
          </div>
          <p className="text-black">
            Export as beautiful HTML, PDF, Markdown, or sync directly to Confluence, Notion, and Zendesk. Always in sync.
          </p>
        </SketchBox>
      </div>
    </div>
  </section>
);

export default FeaturesSection;


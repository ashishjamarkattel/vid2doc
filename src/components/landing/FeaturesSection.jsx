import React from 'react';
import { MousePointer2, Edit3, Share2 } from 'lucide-react'; // Added icons
import { SketchBox, TitleAccent } from '../common';

// 1. Move content to a constant for cleaner code and easier updates
const FEATURES = [
  {
    number: "01",
    title: "Auto-Step Generation",
    desc: "Record clicks, forms, and scrolls. Our AI turns raw actions into concise, numbered steps with precise element identification.",
    color: "bg-pink-200",
    icon: MousePointer2,
  },
  {
    number: "02",
    title: "Integrated Editor",
    desc: "Instantly adjust generated text, crop screenshots, add annotations, or swap elements without ever leaving the document view.",
    color: "bg-blue-200",
    icon: Edit3,
  },
  {
    number: "03",
    title: "One-Click Publishing",
    desc: "Export as beautiful HTML, PDF, Markdown, or sync directly to Confluence, Notion, and Zendesk. Always in sync.",
    color: "bg-yellow-200",
    icon: Share2,
  },
];

const FeaturesSection = () => (
  <section id="features" className="py-20 md:py-32 bg-green-200 border-y-4 border-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Section */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black text-black mb-6 leading-tight">
          DOCUMENTATION <br className="hidden md:block" />
          <TitleAccent>THAT LOOKS LIKE YOU</TitleAccent>
        </h2>
        <p className="text-xl md:text-2xl text-black font-medium max-w-2xl mx-auto border-2 border-black bg-white/50 py-2 px-4 inline-block rounded-lg">
          We extract the steps, you own the style.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-10">
        {FEATURES.map((feature, index) => (
          <SketchBox 
            key={index} 
            colorClass={feature.color} 
            isButton={false}
            // Adding a hard shadow for that "pop"
            className="transform transition-transform hover:-translate-y-2 hover:-translate-x-1 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex flex-col h-full">
              {/* Icon & Number Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <feature.icon className="w-8 h-8 text-black" />
                </div>
                <span className="text-4xl font-black opacity-20">{feature.number}</span>
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-black text-black mb-4 uppercase tracking-tight">
                {feature.title}
              </h3>
              <p className="text-lg text-black leading-relaxed font-medium">
                {feature.desc}
              </p>
            </div>
          </SketchBox>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
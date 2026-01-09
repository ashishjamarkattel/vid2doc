import React, { useState } from 'react';
import { Plus, HelpCircle, MessageCircle } from 'lucide-react';

const QuickAnswers = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: "How secure is my data?", a: "We use bank-grade encryption. Your captures are private by default and only shared when you hit publish." },
    { q: "Can I use my own branding?", a: "Yes! The 'Documentation That Looks Like You' feature allows custom colors, logos, and fonts." },
    { q: "Is there a limit on captures?", a: "Starter plans have limits, but our Pro and Enterprise tiers offer unlimited documentation captures." }
  ];

  return (
    <section className="py-24 bg-[#fdf6e3] relative overflow-visible">
      <div className="max-w-4xl mx-auto px-6 relative">
        
        {/* 1. FLOATING ICON: Sticky to the side */}
        <div className="hidden lg:block absolute -left-24 top-0 h-full">
          <div className="sticky top-1/2 -translate-y-1/2 bg-white border-4 border-black p-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-[-12deg] hover:rotate-0 transition-transform cursor-help">
            <HelpCircle className="w-10 h-10 text-black" />
            <div className="absolute -top-3 -right-3 bg-red-400 border-2 border-black w-6 h-6 rounded-full animate-pulse" />
          </div>
        </div>

        {/* Header */}
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-5xl font-black uppercase tracking-tighter italic">
            Quick <span className="bg-yellow-400 border-2 border-black px-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] inline-block -rotate-1">Answers</span>
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`border-4 border-black bg-white transition-all duration-200 ${
                openIndex === i ? 'translate-x-1 translate-y-1 shadow-none' : 'shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-6 text-left group"
              >
                <span className="text-xl font-black uppercase tracking-tight group-hover:underline decoration-yellow-400 decoration-4">
                  {faq.q}
                </span>
                <div className={`border-2 border-black p-1 rounded transition-colors ${openIndex === i ? 'bg-black text-white' : 'bg-white text-black'}`}>
                  <Plus className={`w-5 h-5 transition-transform duration-300 ${openIndex === i ? 'rotate-45' : ''}`} />
                </div>
              </button>
              
              {openIndex === i && (
                <div className="p-6 pt-0 border-t-4 border-black bg-blue-50 animate-in fade-in slide-in-from-top-2">
                  <p className="text-lg font-bold leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 2. BOTTOM CALLOUT: Floating "Still got questions?" */}
        <div className="mt-16 bg-pink-200 border-4 border-black p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-4">
                <MessageCircle className="w-8 h-8" />
                <p className="font-black uppercase text-xl">Still have questions?</p>
            </div>
            <button className="bg-black text-white px-6 py-3 font-bold rounded-lg hover:bg-gray-800 transition-colors">
                CHATT WITH US
            </button>
        </div>
      </div>
    </section>
  );
};

export default QuickAnswers;
import React from 'react';
import { TitleAccent } from '../common';
import PricingCard from './PricingCard';

const PricingSection = ({ onSignupClick }) => (
  <section id="pricing" className="py-20 md:py-28 bg-yellow-200 border-y-4 border-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-extrabold text-center text-black mb-4">
        SIMPLE <TitleAccent>PRICING</TitleAccent> FOR TEAMS
      </h2>
      <p className="text-xl text-center text-black mb-16 max-w-2xl mx-auto">
        No credit card required to start. Cancel anytime.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        <PricingCard 
          title="Starter"
          price="$9"
          features={[
            "50 Docs per month",
            "Basic AI Step Generation",
            "Standard Export (PDF, HTML)",
            "7-day document history",
          ]}
          primary={false}
          onSignupClick={onSignupClick}
        />
        <PricingCard 
          title="Pro Team"
          price="$29"
          features={[
            "Unlimited Docs",
            "Advanced AI Generation & Editing",
            "Confluence/Notion Sync",
            "Full document history",
            "Team Collaboration Tools",
          ]}
          primary={true}
          onSignupClick={onSignupClick}
        />
        <PricingCard 
          title="Enterprise"
          price="Contact Us"
          features={[
            "Custom Integrations (SSO, SCIM)",
            "Dedicated Account Manager",
            "Custom Capture Solutions",
            "On-premise deployment option",
          ]}
          primary={false}
          onSignupClick={onSignupClick}
        />
      </div>
    </div>
  </section>
);

export default PricingSection;


import React from 'react';
import Header from '../layout/Header';
import HeroSection from './HeroSection';
import CaptureCallout from './CaptureCallout';
import FeaturesSection from './FeaturesSection';
import PricingSection from './PricingSection';
import CTABanner from './CTABanner';
import Footer from './Footer';
import Faq from './Faq';

const LandingPageContent = ({ 
  currentPage, 
  onLogout, 
  isLoggedIn, 
  onSignupClick, 
  isMenuOpen, 
  setIsMenuOpen,
  onLogoClick 
}) => (
  <>
    <Header 
      onLogout={onLogout} 
      currentPage={currentPage} 
      isLoggedIn={isLoggedIn}
      onNewDoc={() => {}}
      onSignupClick={onSignupClick}
      isMenuOpen={isMenuOpen}
      setIsMenuOpen={setIsMenuOpen}
      onLogoClick={onLogoClick}
    />
    <main>
      <HeroSection />
      <CaptureCallout onSignupClick={onSignupClick} />
      <FeaturesSection />
      <PricingSection onSignupClick={onSignupClick} />
      <Faq />
      <CTABanner onSignupClick={onSignupClick} />
    </main>
    <Footer />
  </>
);

export default LandingPageContent;


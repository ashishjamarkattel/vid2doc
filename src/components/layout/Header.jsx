import React from 'react';
import { BookOpen, LogOut, PlusCircle, Menu, X } from 'lucide-react';
import { StyledButton } from '../common';
import { globalStyles } from '../../styles/constants';

const Header = ({ 
  onLogout, 
  currentPage, 
  isLoggedIn, 
  onNewDoc, 
  onSignupClick, 
  isMenuOpen, 
  setIsMenuOpen,
  onLogoClick 
}) => {
  const isDashboard = currentPage === 'dashboard';
  
  return (
    <header className="sticky top-0 z-50 border-b-4 border-black" style={{...globalStyles, backgroundColor: isDashboard ? '#ffffff' : globalStyles.backgroundColor}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button onClick={onLogoClick} className="flex items-center space-x-2 text-2xl font-extrabold text-black">
            <BookOpen className="w-6 h-6 text-red-500" />
            <span>DocGenie {isDashboard ? 'Dashboard' : ''}</span>
          </button>
          {/* Desktop Navigation / Actions */}
          <nav className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <StyledButton onClick={onNewDoc} primary={true} icon={PlusCircle}>
                  New Doc
                </StyledButton>
                <button
                  onClick={onLogout}
                  className="p-3 border-4 border-black rounded-full bg-yellow-300 text-black hover:bg-yellow-400 transition"
                  title="Logout"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </>
            ) : (
              <>
                <a href="#capture" className="text-black font-semibold border-b-2 border-black hover:border-red-500 transition duration-150 p-2">Capture</a>
                <a href="#features" className="text-black font-semibold border-b-2 border-black hover:border-red-500 transition duration-150 p-2">Features</a>
                <a href="#pricing" className="text-black font-semibold border-b-2 border-black hover:border-red-500 transition duration-150 p-2">Pricing</a>
                <StyledButton onClick={onSignupClick} primary={false}>
                  Get Started
                </StyledButton>
              </>
            )}
          </nav>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-black p-2 border-4 border-black rounded-lg bg-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {/* Mobile Menu (Simplified for brevity) */}
      {isMenuOpen && (
        <div className="md:hidden border-t-4 border-black shadow-xl absolute w-full z-40 bg-white">
          {/* ... mobile menu content ... */}
        </div>
      )}
    </header>
  );
};

export default Header;


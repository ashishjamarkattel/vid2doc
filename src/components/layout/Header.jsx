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
    <header 
      className="sticky top-0 z-50 border-b-4 border-black mb-10" 
      style={{
        ...globalStyles, 
        backgroundColor: isDashboard ? '#ffffff' : '#fdf6e3' // Consistency with landing page cream
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24"> {/* Increased height for better balance */}
          
          {/* Logo - Matching your Dashboard text style */}
          <button 
            onClick={onLogoClick} 
            className="flex items-center space-x-2 text-2xl font-black text-black group"
          >
            <div className="bg-red-500 p-1.5 border-2 border-black rounded-lg group-hover:-rotate-6 transition-transform">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="tracking-tighter uppercase italic">DocGenie</span>
            {isDashboard && (
              <span className="hidden sm:inline-block ml-2 text-sm bg-black text-white px-2 py-1 rounded border border-black uppercase font-bold tracking-widest">
                Dashboard
              </span>
            )}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                {/* 1. Pill-shaped New Doc Button like your dashboard image */}
                <button 
                  onClick={onNewDoc}
                  className="flex items-center gap-2 bg-[#ef4444] text-white px-6 py-2.5 rounded-full border-4 border-black font-black uppercase tracking-tight shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <PlusCircle className="w-5 h-5" />
                  New Doc
                </button>

                {/* 2. Styled Logout matching the dashboard yellow accent */}
                <button
                  onClick={onLogout}
                  className="p-2.5 border-4 border-black rounded-full bg-yellow-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 active:shadow-none active:translate-y-[2px] transition-all"
                  title="Logout"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <>
                {/* 3. Navigation Links with thicker underline hover */}
                <div className="flex items-center gap-6 mr-4">
                  {['Capture', 'Features', 'Pricing'].map((item) => (
                    <a 
                      key={item}
                      href={`#${item.toLowerCase()}`} 
                      className="text-black font-black uppercase text-sm tracking-widest hover:text-red-500 transition-colors relative group"
                    >
                      {item}
                      <span className="absolute -bottom-1 left-0 w-0 h-1 bg-black group-hover:w-full transition-all" />
                    </a>
                  ))}
                </div>
                
                <StyledButton 
                  onClick={onSignupClick} 
                  primary={true}
                  className="rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                  Get Started
                </StyledButton>
              </>
            )}
          </nav>

          {/* Mobile Menu Toggle - Modernized */}
          <button
            className="md:hidden text-black p-3 border-4 border-black rounded-xl bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1 transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with the same color background */}
      {isMenuOpen && (
        <div className="md:hidden border-t-4 border-black bg-white p-6 space-y-4 shadow-2xl animate-in slide-in-from-top w-full">
           <button onClick={onNewDoc} className="w-full bg-[#ef4444] text-white p-4 rounded-xl border-4 border-black font-black uppercase">
             New Doc
           </button>
           <button onClick={onLogout} className="w-full bg-yellow-400 text-black p-4 rounded-xl border-4 border-black font-black uppercase">
             Logout
           </button>
        </div>
      )}
    </header>
  );
};

export default Header;
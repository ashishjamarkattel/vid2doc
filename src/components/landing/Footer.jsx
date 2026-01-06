import React from 'react';

const Footer = () => (
  <footer className="py-12 bg-black text-white border-t-4 border-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center text-sm text-gray-400 pt-4">
        &copy; {new Date().getFullYear()} DocGenie. Built with love and thick borders.
      </div>
    </div>
  </footer>
);

export default Footer;


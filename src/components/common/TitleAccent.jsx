import React from 'react';

const TitleAccent = ({ children }) => (
  <span className="relative inline-block px-2">
    <span className="absolute inset-0 bg-yellow-300 transform -skew-x-6"></span>
    <span className="relative font-extrabold text-black">{children}</span>
  </span>
);

export default TitleAccent;


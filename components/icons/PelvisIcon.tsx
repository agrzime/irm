
import React from 'react';

const PelvisIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75c-1.85 0-3.5-.7-4.75-1.85A6.75 6.75 0 0112 3c1.85 0 3.5.7 4.75 1.85A6.75 6.75 0 0112 12.75z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 21V12.75M18 21V12.75" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 16.5h16.5" />
  </svg>
);

export default PelvisIcon;


import React from 'react';
// This is a creative representation of a knee joint
const KneeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75h9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 17.25h9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3.75v16.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-4.142-3.358-7.5-7.5-7.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0 4.142-3.358 7.5-7.5 7.5" />
  </svg>
);

export default KneeIcon;

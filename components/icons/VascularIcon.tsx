
import React from 'react';

const VascularIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-6m0 0V9m0 6H6m6 0h6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9V3m0 0L9 6m3-3l3 3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 15l-3 3m0 0l3-3m-3 3h3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 15l3 3m0 0l-3-3m3 3h-3" />
    </svg>
);

export default VascularIcon;

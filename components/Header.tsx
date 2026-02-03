
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-2xl md:text-3xl font-bold text-cyan-400 tracking-wider">
          Guide des Protocoles IRM
        </h1>
        <p className="text-slate-400 mt-1">
          À destination des manipulateurs et radiologues
        </p>
      </div>
    </header>
  );
};

export default Header;


import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-cyan-400">
          Project Architect AI
        </h1>
        <p className="text-gray-400 mt-1">
          Generating a complete technical blueprint for "ChatWave", a real-time messaging application.
        </p>
      </div>
    </header>
  );
};

export default Header;


import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-500"></div>
        <h2 className="text-2xl font-semibold text-cyan-400 mt-6">Generating Project Plan...</h2>
        <p className="text-gray-400 mt-2">The AI Architect is drafting the technical blueprint. This may take a moment.</p>
    </div>
  );
};

export default LoadingSpinner;

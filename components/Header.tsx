
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Header: React.FC = () => {
  return (
    <header className="w-full max-w-4xl mx-auto text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-2">
        <SparklesIcon className="w-8 h-8 text-cyan-500" />
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 tracking-tight">
          Manitoba Cottage Lot Evaluator
        </h1>
      </div>
      <p className="text-md sm:text-lg text-gray-600">
        AI-powered insights for your dream cottage property in Eastern Manitoba.
      </p>
    </header>
  );
};

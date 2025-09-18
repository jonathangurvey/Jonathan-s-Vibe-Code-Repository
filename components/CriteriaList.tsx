import React, { useState } from 'react';

interface CriteriaListProps {
  criteria: string[];
  isLoading: boolean;
}

const SkeletonLoader: React.FC = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 animate-pulse">
        {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="h-8 bg-gray-300 rounded-md"></div>
        ))}
    </div>
);


export const CriteriaList: React.FC<CriteriaListProps> = ({ criteria, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
      <button 
        onClick={() => setIsExpanded(!isExpanded)} 
        className="w-full flex justify-between items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md"
        aria-expanded={isExpanded}
        aria-controls="criteria-content"
      >
        <h2 className="text-2xl font-semibold text-gray-700">Key Evaluation Criteria</h2>
        <div className="flex items-center text-cyan-600 font-semibold">
          <span>{isExpanded ? 'Hide' : 'Show'} Details</span>
          <svg 
            className={`w-5 h-5 ml-2 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      <div 
        id="criteria-content" 
        className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[500px] mt-6' : 'max-h-0'}`}
      >
        <p className="text-gray-600 mb-6">
          Beyond the basics, here are AI-suggested factors to consider for your ideal cottage location. Use these as a guide when describing your parcel of land below.
        </p>
        {isLoading ? (
          <SkeletonLoader />
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-gray-700">
            {criteria.map((item, index) => (
              <li key={index} className="flex items-center bg-cyan-50 border border-cyan-200 p-2 rounded-md">
                <svg className="w-4 h-4 text-cyan-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
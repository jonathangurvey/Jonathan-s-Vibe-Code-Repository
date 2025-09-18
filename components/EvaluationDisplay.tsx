import React from 'react';
import type { Evaluation } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface EvaluationDisplayProps {
  evaluation: Evaluation | null;
  isEvaluating: boolean;
}

const ScoreGauge: React.FC<{ score: number }> = ({ score }) => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;

    let colorClass = 'text-red-500';
    if (score >= 75) {
        colorClass = 'text-green-500';
    } else if (score >= 50) {
        colorClass = 'text-yellow-500';
    }

    return (
        <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                    className="text-gray-200"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                />
                <circle
                    className={`${colorClass} transition-all duration-1000 ease-out`}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                    transform="rotate(-90 50 50)"
                />
            </svg>
            <span className={`absolute text-3xl font-bold ${colorClass}`}>{score}</span>
        </div>
    );
};


export const EvaluationDisplay: React.FC<EvaluationDisplayProps> = ({ evaluation, isEvaluating }) => {
  if (isEvaluating) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 flex flex-col items-center justify-center min-h-[300px]">
        <LoadingSpinner />
        <p className="mt-4 text-gray-600 font-semibold">AI is analyzing your property...</p>
        <p className="text-gray-500 text-sm">This may take a moment.</p>
      </div>
    );
  }

  if (!evaluation) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 flex flex-col items-center justify-center min-h-[300px] text-center">
          <svg className="w-16 h-16 text-gray-300 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-700">Evaluation Awaits</h3>
          <p className="text-gray-500 mt-2 max-w-sm">Select a point on the map and click 'Evaluate' to see an AI-powered analysis of the property's potential.</p>
      </div>
    );
  }

  return (
    <section className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 animate-fade-in">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Evaluation Result</h2>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col items-center justify-center md:w-1/4">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Suitability Score</h3>
            <ScoreGauge score={evaluation.score} />
        </div>
        <div className="md:w-3/4">
            <h3 className="text-lg font-semibold text-gray-700">Summary</h3>
            <p className="text-gray-600 mb-6">{evaluation.summary}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div>
          <h3 className="text-lg font-semibold text-green-700 mb-3 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.085a2 2 0 00-1.736.93L5.5 8m7 2v5m0 0v5m0-5h-2.187a2 2 0 01-1.736-1.07l-1.5-3a2 2 0 01.353-2.336L8.5 7m7 3h-2.187a2 2 0 00-1.736 1.07l-1.5 3a2 2 0 00.353 2.336L8.5 17"></path></svg>
            Pros
          </h3>
          <ul className="space-y-2">
            {evaluation.pros.map((pro, index) => (
              <li key={index} className="flex items-start p-2 bg-green-50 border-l-4 border-green-500 rounded-r-md">
                <span className="text-green-800">{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-red-700 mb-3 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.738 3h4.017c.163 0 .326.02.485.06L17 4m-7 10v5m0 0v5m0-5H9.813a2 2 0 01-1.736-1.07l-1.5-3a2 2 0 01.353-2.336L8.5 7m-7 7h2.187a2 2 0 001.736-1.07l1.5-3a2 2 0 00-.353-2.336L8.5 3"></path></svg>
            Cons
          </h3>
          <ul className="space-y-2">
            {evaluation.cons.map((con, index) => (
              <li key={index} className="flex items-start p-2 bg-red-50 border-l-4 border-red-500 rounded-r-md">
                <span className="text-red-800">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
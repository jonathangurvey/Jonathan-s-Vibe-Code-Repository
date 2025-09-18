import React, { useState } from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import type { Location } from '../types';

interface LandInputFormProps {
  onEvaluate: (description: string) => void;
  isEvaluating: boolean;
  selectedLocation: Location | null;
}

export const LandInputForm: React.FC<LandInputFormProps> = ({ onEvaluate, isEvaluating, selectedLocation }) => {
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedLocation) {
      onEvaluate(description);
    }
  };

  return (
    <section className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 h-full flex flex-col">
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Evaluate a Location</h2>
      {!selectedLocation ? (
        <div className="flex-grow flex items-center justify-center text-center text-gray-600 p-3 bg-cyan-50 border border-cyan-200 rounded-md" role="status">
          <p>Click a location on the map to begin your evaluation.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col flex-grow">
          <div className="mb-4">
            <p className="text-gray-600 mb-2">
              You've selected a location. Add any extra details below (optional).
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm bg-gray-100 p-2 rounded-md">
              <span>Lat: <strong className="font-mono">{selectedLocation.lat.toFixed(6)}</strong></span>
              <span>Lng: <strong className="font-mono">{selectedLocation.lng.toFixed(6)}</strong></span>
            </div>
          </div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Additional Details</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., 'I know this area has rocky terrain. There's an access road about 200m away...'"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 flex-grow"
            disabled={isEvaluating || !selectedLocation}
          />
          <button
            type="submit"
            disabled={isEvaluating || !selectedLocation}
            className="mt-4 w-full flex justify-center items-center gap-2 bg-cyan-600 text-white font-bold py-3 px-4 rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
          >
            {isEvaluating ? (
              <>
                <LoadingSpinner />
                Evaluating...
              </>
            ) : (
              'Evaluate Selected Location'
            )}
          </button>
        </form>
      )}
    </section>
  );
};
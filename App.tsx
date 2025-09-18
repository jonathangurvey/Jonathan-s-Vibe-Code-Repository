import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { CriteriaList } from './components/CriteriaList';
import { LandInputForm } from './components/LandInputForm';
import { EvaluationDisplay } from './components/EvaluationDisplay';
import { generateEvaluationCriteria, evaluateLandParcel } from './services/geminiService';
import type { Evaluation, Location } from './types';
import Map from './components/Map';
import { DataSources } from './components/DataSources';

const App: React.FC = () => {
  const [criteria, setCriteria] = useState<string[]>([]);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [isLoadingCriteria, setIsLoadingCriteria] = useState<boolean>(true);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCriteria = useCallback(async () => {
    try {
      setIsLoadingCriteria(true);
      setError(null);
      const generatedCriteria = await generateEvaluationCriteria();
      setCriteria(generatedCriteria);
    } catch (e) {
      console.error(e);
      setError('Failed to generate evaluation criteria. Please check your API key and try again.');
    } finally {
      setIsLoadingCriteria(false);
    }
  }, []);

  useEffect(() => {
    fetchCriteria();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMapClick = useCallback((location: Location) => {
    setSelectedLocation(location);
    setEvaluation(null); // Clear previous evaluation when a new spot is clicked
  }, []);

  const handleEvaluate = async (description: string, location: Location) => {
    if (!location || criteria.length === 0) {
      setError('Please select a location and wait for criteria to load.');
      return;
    }
    try {
      setIsEvaluating(true);
      setError(null);
      setEvaluation(null);
      const result = await evaluateLandParcel(description, criteria, location);
      setEvaluation(result);
    } catch (e) {
      console.error(e);
      setError('Failed to evaluate the land parcel. The model may have returned an unexpected format.');
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10"
        style={{backgroundImage: "url('https://picsum.photos/seed/manitoba/1920/1080')"}}
      ></div>
      <div className="relative min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8">
        <Header />
        <main className="w-full max-w-7xl mx-auto space-y-8">
          <CriteriaList criteria={criteria} isLoading={isLoadingCriteria} />
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
            <div className="lg:col-span-3">
              <Map selectedLocation={selectedLocation} onMapClick={handleMapClick} />
            </div>
            <div className="lg:col-span-2">
              <LandInputForm 
                onEvaluate={(desc) => selectedLocation && handleEvaluate(desc, selectedLocation)} 
                isEvaluating={isEvaluating || isLoadingCriteria}
                selectedLocation={selectedLocation} 
              />
            </div>
          </div>
          
          <div>
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-md mb-8" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
            )}
            <EvaluationDisplay evaluation={evaluation} isEvaluating={isEvaluating} />
          </div>
        </main>
        <DataSources />
        <footer className="w-full max-w-7xl mx-auto text-center text-gray-500 mt-8 pb-4">
          <p>&copy; {new Date().getFullYear()} Manitoba Cottage Lot Evaluator. AI-powered insights for your dream property.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;

import React, { useState, useEffect, useCallback } from 'react';
import { generateProjectPlan } from './services/geminiService';
import { ProjectSection } from './types';
import Header from './components/Header';
import ProjectPlanDisplay from './components/ProjectPlanDisplay';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [sections, setSections] = useState<ProjectSection[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const parsePlan = (planText: string): ProjectSection[] => {
    // Remove the initial header if it exists
    const cleanedText = planText.replace(/^### ChatWave Project Architecture\s*/, '');
    
    // Split the text into sections based on the numbered headings
    const sectionRegex = /(?=\n\d+\.\s)/;
    const parts = cleanedText.split(sectionRegex).filter(p => p.trim() !== '');
    
    return parts.map((part, index) => {
      const lines = part.trim().split('\n');
      const title = lines[0]?.trim() || `Section ${index + 1}`;
      const content = lines.slice(1).join('\n').trim();
      return { title, content };
    });
  };

  const fetchPlan = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const planText = await generateProjectPlan();
      if (planText) {
        const parsedSections = parsePlan(planText);
        setSections(parsedSections);
      } else {
        setError('Failed to generate project plan. The response was empty.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while fetching the project plan. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return (
        <div className="text-center text-red-400 bg-red-900/20 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">Error</h2>
          <p>{error}</p>
        </div>
      );
    }
    return <ProjectPlanDisplay sections={sections} />;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;

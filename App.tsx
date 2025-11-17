
import React, { useState } from 'react';
import { Feature } from './types';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import ConceptSimplifier from './components/ConceptSimplifier';
import QuizGenerator from './components/QuizGenerator';
import { BrainCircuitIcon } from './components/Icons';

const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<Feature>('chat');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'chat':
        return <ChatInterface />;
      case 'simplifier':
        return <ConceptSimplifier />;
      case 'quiz':
        return <QuizGenerator />;
      default:
        return <ChatInterface />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <Header activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col">
        {renderFeature()}
      </main>
       <footer className="text-center p-4 text-gray-500 text-sm border-t border-gray-700">
        <div className="flex items-center justify-center gap-2">
            <BrainCircuitIcon className="w-5 h-5" />
            <span>Powered by Gemini</span>
        </div>
      </footer>
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { simplifyConcept } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';
import { LightbulbIcon } from './Icons';

const ConceptSimplifier: React.FC = () => {
  const [text, setText] = useState('');
  const [simplifiedText, setSimplifiedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSimplify = async () => {
    if (!text.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setSimplifiedText('');
    try {
      const response = await simplifyConcept(text);
      setSimplifiedText(response);
    } catch (err) {
      setError('Sorry, failed to simplify the concept. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full flex-grow bg-gray-800 rounded-lg shadow-xl overflow-hidden">
        <div className="p-6 border-b border-gray-700 flex items-center gap-3">
            <LightbulbIcon className="w-8 h-8 text-cyan-400"/>
            <div>
                <h2 className="text-2xl font-bold">Concept Simplifier</h2>
                <p className="text-gray-400">Paste a complex topic and I'll break it down for you.</p>
            </div>
        </div>
      <div className="flex-grow p-6 flex flex-col md:flex-row gap-6 overflow-y-auto">
        <div className="flex-1 flex flex-col">
          <label htmlFor="complex-text" className="mb-2 font-semibold text-gray-300">
            Enter your text here:
          </label>
          <textarea
            id="complex-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g., Explain the theory of relativity..."
            className="flex-grow bg-gray-900 border border-gray-700 rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition w-full resize-none"
            rows={10}
            disabled={isLoading}
          ></textarea>
           <button
            onClick={handleSimplify}
            disabled={isLoading || !text.trim()}
            className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? <><LoadingSpinner size="sm" /> Simplifying...</> : 'Simplify Concept'}
          </button>
        </div>
        <div className="w-full md:w-px bg-gray-700"></div>
        <div className="flex-1 flex flex-col">
          <h3 className="mb-2 font-semibold text-gray-300">Simplified Explanation:</h3>
          <div className="flex-grow bg-gray-900 border border-gray-700 rounded-md p-4 overflow-y-auto prose prose-invert prose-p:text-gray-300 prose-headings:text-white prose-strong:text-cyan-400">
            {isLoading && (
                <div className="flex items-center justify-center h-full">
                    <LoadingSpinner />
                </div>
            )}
            {error && <p className="text-red-400">{error}</p>}
            {!isLoading && !error && !simplifiedText && (
                <div className="text-center text-gray-500 flex items-center justify-center h-full">
                    Your simplified explanation will appear here.
                </div>
            )}
            {simplifiedText && <div dangerouslySetInnerHTML={{ __html: simplifiedText.replace(/\n/g, '<br />') }} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConceptSimplifier;

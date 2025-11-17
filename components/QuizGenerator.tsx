
import React, { useState } from 'react';
import { QuizAttempt, QuizQuestion } from '../types';
import { generateQuiz } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';
import { ClipboardIcon } from './Icons';

const QuizGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [quizAttempt, setQuizAttempt] = useState<QuizAttempt | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setQuizAttempt(null);
    try {
      const questions: QuizQuestion[] = await generateQuiz(topic);
      setQuizAttempt({
        questions,
        userAnswers: {},
        isSubmitted: false,
      });
    } catch (err) {
      setError('Failed to generate quiz. The topic might be too broad or the AI is unavailable. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAnswerSelect = (questionIndex: number, answer: string) => {
    if (quizAttempt?.isSubmitted) return;
    setQuizAttempt(prev => prev ? {
      ...prev,
      userAnswers: { ...prev.userAnswers, [questionIndex]: answer }
    } : null);
  };
  
  const handleSubmitQuiz = () => {
    setQuizAttempt(prev => prev ? { ...prev, isSubmitted: true } : null);
  };
  
  const handleReset = () => {
    setTopic('');
    setQuizAttempt(null);
    setError(null);
  };
  
  const getScore = () => {
    if (!quizAttempt) return 0;
    return quizAttempt.questions.reduce((score, q, i) => {
        return score + (quizAttempt.userAnswers[i] === q.correctAnswer ? 1 : 0);
    }, 0);
  }

  const renderQuiz = () => {
    if (!quizAttempt) return null;
    
    if (quizAttempt.isSubmitted) {
        const score = getScore();
        const total = quizAttempt.questions.length;
        return (
            <div className="text-center bg-gray-900 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-2">Quiz Results</h3>
                <p className="text-4xl font-bold text-cyan-400 mb-4">{score} / {total}</p>
                <p className="text-lg mb-6">{score > total / 2 ? 'Great job!' : 'Keep practicing!'}</p>
                <button onClick={handleReset} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-md transition">
                    Create New Quiz
                </button>
            </div>
        )
    }

    return (
      <div className="space-y-8">
        {quizAttempt.questions.map((q, qIndex) => (
          <div key={qIndex} className="bg-gray-900 p-6 rounded-lg">
            <p className="font-semibold mb-4">{qIndex + 1}. {q.question}</p>
            <div className="space-y-2">
              {q.options.map((option, oIndex) => {
                const isSelected = quizAttempt.userAnswers[qIndex] === option;
                return (
                    <button key={oIndex} onClick={() => handleAnswerSelect(qIndex, option)} className={`w-full text-left p-3 rounded-md transition ${ isSelected ? 'bg-cyan-600 ring-2 ring-cyan-400' : 'bg-gray-700 hover:bg-gray-600'}`}>
                        {option}
                    </button>
                )
              })}
            </div>
          </div>
        ))}
        <button onClick={handleSubmitQuiz} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-200">
            Submit Quiz
        </button>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full flex-grow bg-gray-800 rounded-lg shadow-xl overflow-hidden">
      <div className="p-6 border-b border-gray-700 flex items-center gap-3">
        <ClipboardIcon className="w-8 h-8 text-cyan-400" />
        <div>
          <h2 className="text-2xl font-bold">Quick Quiz Generator</h2>
          <p className="text-gray-400">Enter a topic to test your knowledge.</p>
        </div>
      </div>
      <div className="flex-grow p-6 overflow-y-auto">
        {!quizAttempt && (
          <form onSubmit={handleGenerateQuiz} className="max-w-lg mx-auto">
            <label htmlFor="topic" className="block text-lg font-medium mb-2">
              Quiz Topic:
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., The French Revolution"
              className="w-full bg-gray-700 rounded-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !topic.trim()}
              className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-colors duration-200 flex items-center justify-center gap-2"
            >
              {isLoading ? <><LoadingSpinner size="sm" /> Generating...</> : 'Generate Quiz'}
            </button>
            {error && <p className="text-red-400 text-center mt-4">{error}</p>}
          </form>
        )}
        {isLoading && !quizAttempt && (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <LoadingSpinner size="lg"/>
                <p className="mt-4 text-gray-400">Generating your quiz on "{topic}"...</p>
            </div>
        )}
        {quizAttempt && renderQuiz()}
      </div>
    </div>
  );
};

export default QuizGenerator;

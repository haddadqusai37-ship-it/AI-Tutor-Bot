
import React from 'react';
import { Feature } from '../types';
import { BrainCircuitIcon, ClipboardIcon, LightbulbIcon, MessageIcon } from './Icons';

interface HeaderProps {
  activeFeature: Feature;
  setActiveFeature: (feature: Feature) => void;
}

const Header: React.FC<HeaderProps> = ({ activeFeature, setActiveFeature }) => {
  const navItems = [
    { id: 'chat', label: 'AI Q&A', icon: <MessageIcon className="w-5 h-5" /> },
    { id: 'simplifier', label: 'Concept Simplifier', icon: <LightbulbIcon className="w-5 h-5" /> },
    { id: 'quiz', label: 'Quick Quizzes', icon: <ClipboardIcon className="w-5 h-5" /> },
  ];

  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <BrainCircuitIcon className="h-8 w-8 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-bold text-white">AI Tutor Bot</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveFeature(item.id as Feature)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeFeature === item.id
                    ? 'bg-cyan-500 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <nav className="md:hidden flex items-center justify-around pb-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveFeature(item.id as Feature)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-md text-xs font-medium transition-colors duration-200 w-1/3 ${
                  activeFeature === item.id
                    ? 'text-cyan-400'
                    : 'text-gray-400 hover:text-cyan-400'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
      </div>
    </header>
  );
};

export default Header;

import React from 'react';
import { useAgroMind } from '../context/AgroMindContext';
import { Cloud, Brain, BookOpen, Menu, Sparkles, Sprout } from 'lucide-react';

export const Header = () => {
  const { activeTab, setActiveTab } = useAgroMind();

  return (
    <header className="bg-surface-container-lowest border-b border-surface-variant w-full h-16 flex items-center justify-center sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto h-full">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab('recommend')}
            className="flex items-center gap-2 text-left focus:outline-none"
          >
            <span className="text-headline-md font-bold text-primary flex items-center gap-1.5">
              <Sprout className="w-7 h-7 text-primary fill-primary/20" />
              AgroMind
            </span>
          </button>
          <span className="hidden md:block text-label-sm text-secondary bg-surface-container-high px-2.5 py-1 rounded">
            AI Crop Recommendation Platform
          </span>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex gap-1 h-full items-center">
          <button
            onClick={() => setActiveTab('recommend')}
            className={`px-4 h-full flex items-center border-b-2 font-medium transition-all text-sm ${
              activeTab === 'recommend'
                ? 'text-primary font-bold border-primary bg-surface-container-low/50'
                : 'text-secondary border-transparent hover:text-primary hover:bg-surface-container-low'
            }`}
          >
            Recommendation
          </button>
          <button
            onClick={() => setActiveTab('advisory')}
            className={`px-4 h-full flex items-center border-b-2 font-medium transition-all text-sm ${
              activeTab === 'advisory'
                ? 'text-primary font-bold border-primary bg-surface-container-low/50'
                : 'text-secondary border-transparent hover:text-primary hover:bg-surface-container-low'
            }`}
          >
            Knowledge Base
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 h-full flex items-center border-b-2 font-medium transition-all text-sm ${
              activeTab === 'analytics'
                ? 'text-primary font-bold border-primary bg-surface-container-low/50'
                : 'text-secondary border-transparent hover:text-primary hover:bg-surface-container-low'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 h-full flex items-center border-b-2 font-medium transition-all text-sm ${
              activeTab === 'settings'
                ? 'text-primary font-bold border-primary bg-surface-container-low/50'
                : 'text-secondary border-transparent hover:text-primary hover:bg-surface-container-low'
            }`}
          >
            Settings
          </button>
        </nav>

        {/* Right Badges / Status Icons */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-full border border-surface-variant">
            <Cloud className="w-4 h-4 text-primary" />
            <span className="text-label-sm text-on-surface">Weather Aware</span>
          </div>
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-full border border-surface-variant">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-label-sm text-on-surface">AI Powered</span>
          </div>
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-full border border-surface-variant">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-label-sm text-on-surface">Knowledge Driven</span>
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <div className="lg:hidden flex items-center gap-2">
          <button className="text-secondary p-2 hover:bg-surface-container-low rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
        </div>

      </div>
    </header>
  );
};

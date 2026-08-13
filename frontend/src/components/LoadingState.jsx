import React, { useEffect, useState } from 'react';
import { Sprout, RefreshCw } from 'lucide-react';

const STATUS_MESSAGES = [
  'Analyzing Soil Conditions...',
  'Fetching Live Weather Data...',
  'Running Machine Learning Prediction...',
  'Generating Recommendations...'
];

export const LoadingState = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[70vh] w-full flex flex-col items-center justify-center relative overflow-hidden py-12">
      <div className="relative w-full max-w-md mx-auto px-margin-desktop flex flex-col items-center justify-center text-center z-10">
        
        {/* Logo Area */}
        <div className="mb-stack-lg flex items-center gap-2">
          <Sprout className="w-10 h-10 text-primary fill-primary/20" />
          <span className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
            AgroMind
          </span>
        </div>

        {/* Central Animation */}
        <div className="relative w-32 h-32 mb-stack-lg flex items-center justify-center">
          {/* Pulsing Rings */}
          <div className="absolute inset-0 rounded-full border-2 border-primary pulse-ring"></div>
          <div className="absolute inset-0 rounded-full border-2 border-primary pulse-ring" style={{ animationDelay: '1s' }}></div>
          
          {/* Central Icon Container */}
          <div className="relative z-10 bg-white rounded-full p-6 shadow-[0_12px_24px_rgba(17,24,39,0.06)] border border-surface-variant flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-primary animate-spin" style={{ animationDuration: '3s' }} />
          </div>
        </div>

        {/* Dynamic Status Text */}
        <div className="h-8 mb-stack-sm flex items-center justify-center w-full">
          <p className="font-body-lg text-body-lg text-on-surface font-medium transition-all duration-300">
            {STATUS_MESSAGES[currentStepIndex]}
          </p>
        </div>
        <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-stack-lg text-xs">
          Please wait while AI processes your farm profile
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-[240px] h-1.5 bg-surface-variant rounded-full overflow-hidden">
          <div className="h-full bg-primary progress-bar-fill rounded-full"></div>
        </div>

      </div>

      {/* Ambient Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-container rounded-full opacity-[0.05] blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-container rounded-full opacity-[0.03] blur-3xl"></div>
      </div>
    </div>
  );
};

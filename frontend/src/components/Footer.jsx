import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-surface-container-low border-t border-surface-variant w-full mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center w-full py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <span className="text-body-lg font-bold text-primary block mb-1">🌱 AgroMind</span>
          <span className="text-body-md text-secondary text-sm">
            © 2026 AgroMind AI. Precision Agriculture for a Sustainable Future.
          </span>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a className="text-label-sm text-secondary hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="text-label-sm text-secondary hover:text-primary transition-colors" href="#">Terms of Service</a>
          <a className="text-label-sm text-secondary hover:text-primary transition-colors" href="#">API Documentation</a>
          <a className="text-label-sm text-secondary hover:text-primary transition-colors" href="#">Contact Support</a>
        </nav>
      </div>
    </footer>
  );
};

import React from 'react';
import { AgroMindProvider, useAgroMind } from './context/AgroMindContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RecommendationFlow } from './pages/RecommendationFlow';
import { AdvisoryPage } from './pages/AdvisoryPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';

const MainContent = () => {
  const { activeTab } = useAgroMind();

  return (
    <main className="flex-grow w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-lg md:py-12">
      {activeTab === 'recommend' && <RecommendationFlow />}
      {activeTab === 'advisory' && <AdvisoryPage />}
      {activeTab === 'analytics' && <AnalyticsPage />}
      {activeTab === 'settings' && <SettingsPage />}
    </main>
  );
};

export default function App() {
  return (
    <AgroMindProvider>
      <div className="min-h-screen flex flex-col bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </AgroMindProvider>
  );
}

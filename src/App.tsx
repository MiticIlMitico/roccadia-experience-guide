import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { DayPlansView } from './components/DayPlansView';
import { SpotsExplorer } from './components/SpotsExplorer';
import { DiningGuide } from './components/DiningGuide';
import { SelectedPhotosGallery } from './components/SelectedPhotosGallery';
import { Footer } from './components/Footer';
import { ALL_SPOTS } from './data/roccadiaData';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'piani' | 'esplora' | 'ristoranti' | 'galleria'>('piani');

  // Smooth scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2D2A26]">
      {/* Header & Mobile Bottom Bar Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-8 py-6 space-y-10">
        
        {/* Top Hero Banner */}
        <HeroBanner
          onStartExplore={() => setActiveTab('esplora')}
          onOpenPlans={() => setActiveTab('piani')}
        />

        {/* Tab Views */}
        {activeTab === 'piani' && (
          <DayPlansView />
        )}

        {activeTab === 'esplora' && (
          <SpotsExplorer
            spots={ALL_SPOTS}
          />
        )}

        {activeTab === 'ristoranti' && (
          <DiningGuide />
        )}

        {activeTab === 'galleria' && (
          <SelectedPhotosGallery />
        )}

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;

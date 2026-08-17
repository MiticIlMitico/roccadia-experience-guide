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
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('roccadia_completed_spots');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('roccadia_completed_spots', JSON.stringify(completedIds));
    } catch (e) {
      console.error(e);
    }
  }, [completedIds]);

  const handleToggleCompleted = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1E293B]">
      {/* Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        completedCount={completedIds.length}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-4 space-y-8">
        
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
            completedIds={completedIds}
            onToggleCompleted={handleToggleCompleted}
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

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { InteractivePlanner } from './components/InteractivePlanner';
import { ItineraryThreeDays } from './components/ItineraryThreeDays';
import { FlavorsShop } from './components/FlavorsShop';
import { TravelChecklist } from './components/TravelChecklist';
import { Footer } from './components/Footer';
import { EXPERIENCES } from './data/roccadiaData';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'explore' | 'itinerary' | 'flavors' | 'checklist'>('explore');
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('roccadia_completed_experiences');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('roccadia_completed_experiences', JSON.stringify(completedIds));
    } catch (e) {
      console.error(e);
    }
  }, [completedIds]);

  const handleToggleCompleted = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClearAll = () => {
    setCompletedIds([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1E293B]">
      {/* Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        completedCount={completedIds.length}
        totalCount={EXPERIENCES.length}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-4 space-y-8">
        
        {/* Top Hero Banner */}
        <HeroBanner onStartExplore={() => setActiveTab('explore')} />

        {/* Tab Views */}
        {activeTab === 'explore' && (
          <InteractivePlanner
            experiences={EXPERIENCES}
            completedIds={completedIds}
            onToggleCompleted={handleToggleCompleted}
          />
        )}

        {activeTab === 'itinerary' && (
          <ItineraryThreeDays />
        )}

        {activeTab === 'flavors' && (
          <FlavorsShop />
        )}

        {activeTab === 'checklist' && (
          <TravelChecklist
            experiences={EXPERIENCES}
            completedIds={completedIds}
            onToggleCompleted={handleToggleCompleted}
            onClearAll={handleClearAll}
            onGoExplore={() => setActiveTab('explore')}
          />
        )}

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;

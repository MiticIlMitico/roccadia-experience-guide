import React from 'react';
import { Compass, Calendar, ShoppingBag, CheckSquare, Phone, MapPin, Sun } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

interface NavbarProps {
  activeTab: 'explore' | 'itinerary' | 'flavors' | 'checklist';
  setActiveTab: (tab: 'explore' | 'itinerary' | 'flavors' | 'checklist') => void;
  completedCount: number;
  totalCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  completedCount,
  totalCount
}) => {
  return (
    <header className="sticky top-0 z-50 glass-panel shadow-sm border-b border-[#963E27]/10">
      {/* Top micro bar */}
      <div className="bg-[#1E293B] text-[#FDFBF7] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="flex items-center font-medium text-[#D9A05B]">
              <MapPin className="w-3.5 h-3.5 mr-1" />
              {TENUTA_INFO.location}
            </span>
            <span className="hidden sm:inline text-slate-400">|</span>
            <span className="hidden sm:flex items-center text-slate-300">
              <Sun className="w-3.5 h-3.5 mr-1 text-amber-400" />
              Stagione Estiva & Primaverile - Piscine Attive
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <a
              href={`tel:${TENUTA_INFO.phone}`}
              className="flex items-center text-[#D9A05B] hover:underline font-semibold"
            >
              <Phone className="w-3 h-3 mr-1" />
              <span className="hidden sm:inline">Reception:</span> {TENUTA_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand */}
        <div 
          onClick={() => setActiveTab('explore')}
          className="cursor-pointer flex items-center space-x-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#963E27] to-[#732E1C] flex items-center justify-center text-white font-serif font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
            R
          </div>
          <div>
            <span className="block font-serif font-bold text-lg md:text-xl text-[#963E27] leading-tight">
              Tenuta di Roccadia
            </span>
            <span className="block text-[11px] font-semibold text-[#4A5D4E] tracking-wider uppercase">
              Guest Experience Guide
            </span>
          </div>
        </div>

        {/* Desktop Tabs */}
        <nav className="hidden md:flex items-center space-x-1 bg-[#F7F3EB] p-1.5 rounded-2xl border border-[#963E27]/10">
          <button
            onClick={() => setActiveTab('explore')}
            className={`flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'explore'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <Compass className="w-4 h-4 mr-2" />
            Cosa Fare Ora
          </button>

          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'itinerary'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Itinerario 3 Giorni
          </button>

          <button
            onClick={() => setActiveTab('flavors')}
            className={`flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'flavors'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Sapori & Bottega
          </button>

          <button
            onClick={() => setActiveTab('checklist')}
            className={`flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-all relative ${
              activeTab === 'checklist'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <CheckSquare className="w-4 h-4 mr-2" />
            Checklist
            {completedCount > 0 && (
              <span className="ml-1.5 bg-[#D9A05B] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {completedCount}/{totalCount}
              </span>
            )}
          </button>
        </nav>

        {/* Quick Action Button */}
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(TENUTA_INFO.coordinates)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl bg-[#4A5D4E] text-white text-xs font-bold hover:bg-[#354438] transition-colors shadow-sm"
        >
          <MapPin className="w-3.5 h-3.5 mr-1.5" />
          Navigatore
        </a>
      </div>

      {/* Mobile Sticky Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#963E27]/15 py-2 px-3 flex justify-around items-center shadow-lg">
        <button
          onClick={() => setActiveTab('explore')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'explore' ? 'text-[#963E27]' : 'text-slate-600'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          <span>Esplora</span>
        </button>

        <button
          onClick={() => setActiveTab('itinerary')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'itinerary' ? 'text-[#963E27]' : 'text-slate-600'
          }`}
        >
          <Calendar className="w-5 h-5 mb-0.5" />
          <span>3 Giorni</span>
        </button>

        <button
          onClick={() => setActiveTab('flavors')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'flavors' ? 'text-[#963E27]' : 'text-slate-600'
          }`}
        >
          <ShoppingBag className="w-5 h-5 mb-0.5" />
          <span>Sapori</span>
        </button>

        <button
          onClick={() => setActiveTab('checklist')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold relative ${
            activeTab === 'checklist' ? 'text-[#963E27]' : 'text-slate-600'
          }`}
        >
          <CheckSquare className="w-5 h-5 mb-0.5" />
          <span>Checklist</span>
          {completedCount > 0 && (
            <span className="absolute -top-1 right-2 bg-[#D9A05B] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {completedCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

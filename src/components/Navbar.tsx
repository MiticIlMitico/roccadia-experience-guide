import React from 'react';
import { Compass, Calendar, Utensils, Camera, Phone, MapPin, Sun } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

interface NavbarProps {
  activeTab: 'piani' | 'esplora' | 'ristoranti' | 'galleria';
  setActiveTab: (tab: 'piani' | 'esplora' | 'ristoranti' | 'galleria') => void;
  completedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  completedCount
}) => {
  return (
    <header className="sticky top-0 z-50 glass-panel shadow-sm border-b border-[#963E27]/10">
      {/* Top micro bar */}
      <div className="bg-[#1E293B] text-[#FDFBF7] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="flex items-center font-semibold text-[#D9A05B]">
              <MapPin className="w-3.5 h-3.5 mr-1" />
              {TENUTA_INFO.town}
            </span>
            <span className="hidden sm:inline text-slate-400">|</span>
            <span className="hidden sm:flex items-center text-slate-300">
              <Sun className="w-3.5 h-3.5 mr-1 text-amber-400" />
              Attività & Ristoranti entro 30 min di auto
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
          onClick={() => setActiveTab('piani')}
          className="cursor-pointer flex items-center space-x-3 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#963E27] to-[#732E1C] flex items-center justify-center text-white font-serif font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
            R
          </div>
          <div>
            <span className="block font-serif font-bold text-lg md:text-xl text-[#963E27] leading-tight">
              Tenuta di Roccadia
            </span>
            <span className="block text-[11px] font-semibold text-[#4A5D4E] tracking-wider uppercase">
              Guida Esperienze & Dintorni
            </span>
          </div>
        </div>

        {/* Desktop Tabs */}
        <nav className="hidden md:flex items-center space-x-1 bg-[#F7F3EB] p-1.5 rounded-2xl border border-[#963E27]/10">
          <button
            onClick={() => setActiveTab('piani')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'piani'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <Calendar className="w-4 h-4 mr-1.5" />
            Piani Giornata
          </button>

          <button
            onClick={() => setActiveTab('esplora')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'esplora'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <Compass className="w-4 h-4 mr-1.5" />
            Tutti i Posti (&lt; 30 min)
          </button>

          <button
            onClick={() => setActiveTab('ristoranti')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'ristoranti'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <Utensils className="w-4 h-4 mr-1.5" />
            Ristoranti & Aperitivi
          </button>

          <button
            onClick={() => setActiveTab('galleria')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-extrabold transition-all relative ${
              activeTab === 'galleria'
                ? 'bg-[#963E27] text-white shadow-md'
                : 'text-[#1E293B] hover:bg-[#963E27]/10'
            }`}
          >
            <Camera className="w-4 h-4 mr-1.5" />
            Foto & Preferiti
            {completedCount > 0 && (
              <span className="ml-1.5 bg-[#D9A05B] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {completedCount}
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
          onClick={() => setActiveTab('piani')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'piani' ? 'text-[#963E27] font-bold' : 'text-slate-600'
          }`}
        >
          <Calendar className="w-5 h-5 mb-0.5" />
          <span>Piani</span>
        </button>

        <button
          onClick={() => setActiveTab('esplora')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'esplora' ? 'text-[#963E27] font-bold' : 'text-slate-600'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          <span>Posti</span>
        </button>

        <button
          onClick={() => setActiveTab('ristoranti')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'ristoranti' ? 'text-[#963E27] font-bold' : 'text-slate-600'
          }`}
        >
          <Utensils className="w-5 h-5 mb-0.5" />
          <span>Cibo</span>
        </button>

        <button
          onClick={() => setActiveTab('galleria')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-xs font-semibold relative ${
            activeTab === 'galleria' ? 'text-[#963E27] font-bold' : 'text-slate-600'
          }`}
        >
          <Camera className="w-5 h-5 mb-0.5" />
          <span>Foto</span>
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

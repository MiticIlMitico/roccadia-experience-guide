import React from 'react';
import { Compass, Calendar, Utensils, Camera, Phone, MapPin } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

interface NavbarProps {
  activeTab: 'piani' | 'esplora' | 'ristoranti' | 'galleria';
  setActiveTab: (tab: 'piani' | 'esplora' | 'ristoranti' | 'galleria') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab
}) => {
  return (
    <>
      {/* Top Header Navigation (Desktop & Top Bar) */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#2D2A26]/10 transition-all">
        {/* Top subtle micro line */}
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center text-[11px] text-[#736E65] border-b border-[#2D2A26]/5 font-light">
          <div className="flex items-center space-x-2">
            <MapPin className="w-3 h-3 text-[#963E27]" />
            <span>{TENUTA_INFO.town} • Sicilia Orientale</span>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href={`tel:${TENUTA_INFO.phone}`}
              className="hover:text-[#963E27] transition-colors flex items-center"
            >
              <Phone className="w-3 h-3 mr-1 text-[#963E27]" />
              <span>Reception: {TENUTA_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Main Bar */}
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
          
          {/* Brand */}
          <div 
            onClick={() => setActiveTab('piani')}
            className="cursor-pointer flex items-center space-x-3 group"
          >
            <div className="w-9 h-9 rounded-full bg-[#963E27] text-white flex items-center justify-center font-editorial text-xl font-normal shadow-sm group-hover:scale-105 transition-transform">
              R
            </div>
            <div>
              <span className="block font-editorial text-2xl text-[#2D2A26] font-normal leading-tight">
                Tenuta di Roccadia
              </span>
              <span className="block text-[10px] tracking-[0.2em] font-medium text-[#736E65] uppercase">
                Guest Experience Guide
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#F5F2EB] p-1.5 rounded-full border border-[#2D2A26]/10">
            <button
              onClick={() => setActiveTab('piani')}
              className={`flex items-center px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === 'piani'
                  ? 'bg-[#2D2A26] text-white shadow-sm'
                  : 'text-[#524D45] hover:text-[#2D2A26] hover:bg-white/50'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Piani Giornata
            </button>

            <button
              onClick={() => setActiveTab('esplora')}
              className={`flex items-center px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === 'esplora'
                  ? 'bg-[#2D2A26] text-white shadow-sm'
                  : 'text-[#524D45] hover:text-[#2D2A26] hover:bg-white/50'
              }`}
            >
              <Compass className="w-3.5 h-3.5 mr-1.5" />
              Tutti i Posti (&lt; 30 min)
            </button>

            <button
              onClick={() => setActiveTab('ristoranti')}
              className={`flex items-center px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === 'ristoranti'
                  ? 'bg-[#2D2A26] text-white shadow-sm'
                  : 'text-[#524D45] hover:text-[#2D2A26] hover:bg-white/50'
              }`}
            >
              <Utensils className="w-3.5 h-3.5 mr-1.5" />
              Ristoranti & Aperitivi
            </button>

            <button
              onClick={() => setActiveTab('galleria')}
              className={`flex items-center px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === 'galleria'
                  ? 'bg-[#2D2A26] text-white shadow-sm'
                  : 'text-[#524D45] hover:text-[#2D2A26] hover:bg-white/50'
              }`}
            >
              <Camera className="w-3.5 h-3.5 mr-1.5" />
              Foto Tenuta
            </button>
          </nav>

          {/* Quick GPS Navigator link */}
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(TENUTA_INFO.coordinates)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-white hover:bg-[#FAF8F5] text-[#2D2A26] text-xs font-medium border border-[#2D2A26]/15 transition-all shadow-sm"
          >
            <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#963E27]" />
            Navigatore
          </a>
        </div>
      </header>

      {/* Dedicated Mobile Floating Bottom Navigation Bar (Thumb Friendly) */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
        <nav className="bg-[#FAF8F5]/95 backdrop-blur-xl border border-[#2D2A26]/15 p-1.5 rounded-full shadow-2xl flex items-center justify-around">
          <button
            onClick={() => setActiveTab('piani')}
            className={`flex-1 py-2 px-1 rounded-full text-[11px] font-medium flex flex-col items-center justify-center transition-all cursor-pointer ${
              activeTab === 'piani'
                ? 'bg-[#2D2A26] text-white shadow-md'
                : 'text-[#736E65] hover:text-[#2D2A26]'
            }`}
          >
            <Calendar className="w-4 h-4 mb-0.5" />
            <span>Piani</span>
          </button>

          <button
            onClick={() => setActiveTab('esplora')}
            className={`flex-1 py-2 px-1 rounded-full text-[11px] font-medium flex flex-col items-center justify-center transition-all cursor-pointer ${
              activeTab === 'esplora'
                ? 'bg-[#2D2A26] text-white shadow-md'
                : 'text-[#736E65] hover:text-[#2D2A26]'
            }`}
          >
            <Compass className="w-4 h-4 mb-0.5" />
            <span>Posti</span>
          </button>

          <button
            onClick={() => setActiveTab('ristoranti')}
            className={`flex-1 py-2 px-1 rounded-full text-[11px] font-medium flex flex-col items-center justify-center transition-all cursor-pointer ${
              activeTab === 'ristoranti'
                ? 'bg-[#2D2A26] text-white shadow-md'
                : 'text-[#736E65] hover:text-[#2D2A26]'
            }`}
          >
            <Utensils className="w-4 h-4 mb-0.5" />
            <span>Cibo</span>
          </button>

          <button
            onClick={() => setActiveTab('galleria')}
            className={`flex-1 py-2 px-1 rounded-full text-[11px] font-medium flex flex-col items-center justify-center transition-all cursor-pointer ${
              activeTab === 'galleria'
                ? 'bg-[#2D2A26] text-white shadow-md'
                : 'text-[#736E65] hover:text-[#2D2A26]'
            }`}
          >
            <Camera className="w-4 h-4 mb-0.5" />
            <span>Foto</span>
          </button>
        </nav>
      </div>
    </>
  );
};

import React from 'react';
import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

interface HeroBannerProps {
  onStartExplore: () => void;
  onOpenPlans: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onStartExplore, onOpenPlans }) => {
  return (
    <div className="relative overflow-hidden rounded-[2.5rem] bg-[#F5F2EB] border border-[#2D2A26]/10 shadow-sm mx-1 mb-10 transition-all">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Editorial Headline & Intros */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#2D2A26]/10 text-xs font-medium text-[#963E27] tracking-wider uppercase">
            <span>Dimora Cistercense 1070 d.C. • Carlentini (SR)</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#2D2A26] font-normal leading-[1.08]">
            Vivi Roccadia & la Costa Iblea nel raggio di 25 min.
          </h1>

          <p className="text-base sm:text-lg text-[#736E65] font-light leading-relaxed max-w-xl">
            Tiro con la carabina, passeggiate a cavallo e 3 piscine all'aperto qui in tenuta. Calette nascoste in gommone e aperifish al tramonto a <strong>Brucoli</strong>, mare dorato ad <strong>Agnone</strong> e il fascino antico di <strong>Pantalica</strong>.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
            <button
              onClick={onOpenPlans}
              className="px-6 py-3.5 rounded-full bg-[#2D2A26] hover:bg-[#1E293B] text-[#FAF8F5] text-xs font-medium tracking-wide transition-all shadow-md flex items-center space-x-2 group cursor-pointer"
            >
              <span>Sfoglia i Piani Giornata</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onStartExplore}
              className="px-6 py-3.5 rounded-full bg-white hover:bg-[#FAF8F5] text-[#2D2A26] border border-[#2D2A26]/15 text-xs font-medium transition-colors flex items-center cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 mr-2 text-[#963E27]" />
              Esplora Tutti i Posti
            </button>
          </div>
        </div>

        {/* Right Column: Refined Editorial Photo Collage / Spotlight */}
        <div className="lg:col-span-5 relative">
          <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl border border-white/60">
            <img
              src="/photos/selected_1.jpg"
              alt="Tenuta di Roccadia"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
              <span className="text-[10px] font-medium tracking-widest uppercase text-amber-200 block">
                Panorama Feudo
              </span>
              <h3 className="font-editorial text-2xl font-normal leading-tight text-[#FAF8F5]">
                14 Ettari di agrumeti biologici con vista aperta sull'Etna
              </h3>
            </div>
          </div>

          {/* Floating Subtle Quote Chip */}
          <div className="hidden sm:flex absolute -bottom-4 -left-6 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-[#2D2A26]/10 shadow-lg items-center space-x-3 max-w-xs">
            <MapPin className="w-4 h-4 text-[#963E27] shrink-0" />
            <span className="text-[11px] text-[#524D45] font-light leading-snug">
              Tutte le mete e ristoranti distano tra i <strong>10 e i 25 minuti</strong> in auto.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

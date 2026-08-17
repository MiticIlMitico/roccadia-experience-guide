import React from 'react';
import { MapPin, Sun, Trees, Waves, ShieldCheck, ArrowRight, Target, Anchor } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

interface HeroBannerProps {
  onStartExplore: () => void;
  onOpenPlans: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onStartExplore, onOpenPlans }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl mx-4 mt-4 mb-8 bg-[#1E293B] text-white shadow-2xl">
      {/* Background Image using the user's verified selected photo */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-overlay scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url('/photos/selected_1.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] via-[#1E293B]/75 to-transparent" />
      
      {/* Mediterranean Atmosphere Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9A05B]/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#963E27]/30 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

      {/* Content Container */}
      <div className="relative max-w-5xl mx-auto px-6 py-10 md:py-14 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Main Text */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#963E27]/80 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-white shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D9A05B]" />
            <span>Monastero Cistercense Anno 1070 • Carlentini (SR)</span>
          </div>

          <h1 className="font-serif font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight text-[#FDFBF7]">
            Cosa Fare a <span className="text-[#D9A05B] underline decoration-[#963E27]">Roccadia & Dintorni</span> (&lt; 30 min)
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
            Tiro con la carabina, maneggio cavalli, 3 piscine e fattoria qui in agriturismo. Più gite in gommone e calette a <strong>Brucoli</strong>, aperifish al tramonto sul fiordo, spiaggia dorata ad <strong>Agnone Bagni</strong>, <strong>Pantalica</strong> e i sapori autentici della Sicilia orientale.
          </p>

          {/* Quick Category Badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2 text-xs">
            <span className="flex items-center px-3 py-1 rounded-xl bg-white/10 backdrop-blur-sm text-slate-200 border border-white/10">
              <Target className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
              Tiro Carabina & Cavalli (0 km)
            </span>
            <span className="flex items-center px-3 py-1 rounded-xl bg-white/10 backdrop-blur-sm text-slate-200 border border-white/10">
              <Anchor className="w-3.5 h-3.5 mr-1.5 text-sky-400" />
              Brucoli Fiordo & Calette (20 min)
            </span>
            <span className="flex items-center px-3 py-1 rounded-xl bg-white/10 backdrop-blur-sm text-slate-200 border border-white/10">
              <Waves className="w-3.5 h-3.5 mr-1.5 text-amber-300" />
              Agnone Spiaggia Vista Etna (18 min)
            </span>
          </div>

          {/* Action CTAs */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
            <button
              onClick={onOpenPlans}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#963E27] to-[#732E1C] hover:from-[#732E1C] hover:to-[#572214] text-white text-xs font-bold shadow-lg transition-all flex items-center justify-center space-x-2 group"
            >
              <span>Vedi i Piani Giornata Completi</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onStartExplore}
              className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors flex items-center justify-center"
            >
              <MapPin className="w-4 h-4 mr-2 text-[#D9A05B]" />
              Esplora Tutti i Posti
            </button>
          </div>
        </div>

        {/* Feature Cards Column */}
        <div className="w-full md:w-80 grid grid-cols-2 md:grid-cols-1 gap-3">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-left">
            <span className="block text-xl font-bold font-serif text-[#D9A05B]">10 - 25 Minuti</span>
            <span className="text-xs text-slate-300">Tempo medio in auto da Roccadia a tutte le mete</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-left">
            <span className="block text-xl font-bold font-serif text-[#D9A05B]">4 Piani Dedicati</span>
            <span className="text-xs text-slate-300">Dalla mattina alla sera senza perdersi nulla</span>
          </div>

          <div className="col-span-2 md:col-span-1 p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-left flex items-center space-x-3">
            <Sun className="w-7 h-7 text-amber-400 shrink-0" />
            <div>
              <span className="block text-xs font-bold text-white">Consiglio Rapido Serale</span>
              <span className="text-[11px] text-slate-300 leading-tight block">
                Aperifish al SUDcafè a Brucoli o Pizzoli ripieni a Sortino!
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

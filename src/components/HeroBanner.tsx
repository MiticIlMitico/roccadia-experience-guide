import React from 'react';
import { MapPin, Sun, Trees, Waves, ShieldCheck, ArrowRight } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

interface HeroBannerProps {
  onStartExplore: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onStartExplore }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl mx-4 mt-4 mb-8 bg-[#1E293B] text-white shadow-2xl">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url('/photos/roccadia_3.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] via-[#1E293B]/70 to-transparent" />
      
      {/* Decorative Mediterranean Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9A05B]/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#963E27]/30 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

      {/* Content Container */}
      <div className="relative max-w-5xl mx-auto px-6 py-12 md:py-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Main Text */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#963E27]/80 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-white shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D9A05B]" />
            <span>Dimora Storica Cistercense • Anno 1070 d.C.</span>
          </div>

          <h1 className="font-serif font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight text-[#FDFBF7]">
            Il Tuo Soggiorno Perfetto alla <span className="text-[#D9A05B] underline decoration-[#963E27]">Tenuta di Roccadia</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
            {TENUTA_INFO.extension}. Un'oasi di pace tra colline panoramiche, tiro con la carabina, passeggiate a cavallo, 3 piscine e le mete più affascinanti della Sicilia sud-orientale a portata di auto.
          </p>

          {/* Quick Badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2 text-xs">
            <span className="flex items-center px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-slate-200 border border-white/10">
              <Trees className="w-3.5 h-3.5 mr-1.5 text-[#4A5D4E]" />
              Fattoria & Agrumeti Bio
            </span>
            <span className="flex items-center px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-slate-200 border border-white/10">
              <Waves className="w-3.5 h-3.5 mr-1.5 text-sky-400" />
              3 Piscine & SPA
            </span>
            <span className="flex items-center px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-slate-200 border border-white/10">
              <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#D9A05B]" />
              Carlentini (SR)
            </span>
          </div>

          {/* Action CTA */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
            <button
              onClick={onStartExplore}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#963E27] to-[#732E1C] hover:from-[#732E1C] hover:to-[#572214] text-white text-sm font-bold shadow-lg transition-all flex items-center justify-center space-x-2 group"
            >
              <span>Organizza la Tua Giornata</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(TENUTA_INFO.coordinates)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 transition-colors flex items-center justify-center"
            >
              <MapPin className="w-4 h-4 mr-2 text-[#D9A05B]" />
              Ottieni Indicazioni GPS
            </a>
          </div>
        </div>

        {/* Feature Cards Column */}
        <div className="w-full md:w-80 grid grid-cols-2 md:grid-cols-1 gap-3">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-left">
            <span className="block text-2xl font-bold font-serif text-[#D9A05B]">14 Ettari</span>
            <span className="text-xs text-slate-300">Parco botanico & agrumeti biologici</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-left">
            <span className="block text-2xl font-bold font-serif text-[#D9A05B]">20 - 50 Min</span>
            <span className="text-xs text-slate-300">Da Brucoli, Pantalica, Ortigia ed Etna</span>
          </div>

          <div className="col-span-2 md:col-span-1 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-left flex items-center space-x-3">
            <Sun className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <span className="block text-xs font-bold text-white">Consiglio del Giorno</span>
              <span className="text-[11px] text-slate-300 leading-tight block">
                Pomeriggio in piscina in tenuta, sera per aperitivo al fiordo di Brucoli!
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

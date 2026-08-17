import React, { useState } from 'react';
import { Utensils, Wine, MapPin, Sparkles, Navigation, Clock, Sun, Moon } from 'lucide-react';
import { ALL_SPOTS } from '../data/roccadiaData';

export const DiningGuide: React.FC = () => {
  const [filterTown, setFilterTown] = useState<'all' | 'in_tenuta' | 'brucoli' | 'agnone' | 'lentini' | 'sortino'>('all');

  const diningSpots = ALL_SPOTS.filter((s) => s.type === 'ristoranti_aperitivi');

  const filteredDining = diningSpots.filter((s) => {
    if (filterTown === 'in_tenuta') return s.distanceKm === 0;
    if (filterTown === 'brucoli') return s.town.toLowerCase().includes('brucoli');
    if (filterTown === 'agnone') return s.town.toLowerCase().includes('agnone');
    if (filterTown === 'lentini') return s.town.toLowerCase().includes('lentini') || s.town.toLowerCase().includes('carlentini');
    if (filterTown === 'sortino') return s.town.toLowerCase().includes('sortino');
    return true;
  });

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#4A5D4E] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-emerald-700/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-3xl space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
            <Utensils className="w-3.5 h-3.5 mr-1.5 text-amber-300" />
            Guida ai Ristoranti, Aperitivi & Pasticcerie
          </span>
          <h2 className="font-serif font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FDFBF7]">
            I Sapori della Nostra Terra nel Raggio di 25 min
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            Dalla colazione con granita e cannoli a Lentini, all'aperifish al tramonto sul fiordo di Brucoli, fino ai famosi Pizzoli ripieni di Sortino e alla cucina contadina in agriturismo.
          </p>
        </div>
      </div>

      {/* Town Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'Tutti i Locali' },
          { id: 'in_tenuta', label: 'In Tenuta (0 km)' },
          { id: 'brucoli', label: 'Brucoli (Pesce & Aperitivi al Mare)' },
          { id: 'agnone', label: 'Agnone Bagni (Terrazza sul Mare)' },
          { id: 'lentini', label: 'Lentini / Carlentini (Colazione & Trattorie)' },
          { id: 'sortino', label: 'Sortino (I Famosi Pizzoli)' }
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setFilterTown(btn.id as any)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              filterTown === btn.id
                ? 'bg-[#963E27] text-white shadow-md'
                : 'bg-[#F7F3EB] text-slate-700 hover:bg-[#963E27]/10 border border-[#963E27]/10'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Dining Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDining.map((spot) => (
          <div 
            key={spot.id}
            className="bg-white p-6 rounded-3xl border border-[#963E27]/15 card-elevation flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-[#963E27]/10 text-[#963E27] mb-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {spot.distanceKm === 0 ? 'In Tenuta (0 km)' : `${spot.distanceKm} km • ${spot.driveTimeMinutes} min da qui`}
                  </span>
                  <h3 className="font-serif font-bold text-xl text-[#1E293B] leading-snug">
                    {spot.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#4A5D4E]">
                    {spot.town} • {spot.subtitle}
                  </p>
                </div>
                {spot.priceLevel && (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
                    {spot.priceLevel}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {spot.description}
              </p>

              {/* Recommended venue box */}
              {spot.recommendedVenueOrDish && (
                <div className="p-3.5 rounded-2xl bg-[#F7F3EB] border border-[#963E27]/10 text-xs space-y-1">
                  <span className="font-bold text-[#963E27] flex items-center">
                    <Wine className="w-3.5 h-3.5 mr-1 text-[#D9A05B]" />
                    Locale & Specialità:
                  </span>
                  <p className="text-slate-800 font-semibold">
                    {spot.recommendedVenueOrDish}
                  </p>
                </div>
              )}

              {/* Must-eat items */}
              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                  Piatto / Esperienza consigliata:
                </span>
                {spot.mustDoOrEat.map((dish, i) => (
                  <div key={i} className="flex items-start text-xs text-slate-700">
                    <Sparkles className="w-3.5 h-3.5 text-[#D9A05B] mr-1.5 shrink-0 mt-0.5" />
                    <span>{dish}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom action */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-medium">
                {spot.timeSlot.includes('tramonto') ? 'Ideale all\'aperitivo o sera' : 'Giorno & Sera'}
              </span>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(spot.googleMapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#4A5D4E] hover:bg-[#354438] text-white text-xs font-bold transition-colors flex items-center shadow-sm"
              >
                <Navigation className="w-3.5 h-3.5 mr-1" />
                Navigatore & Info
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

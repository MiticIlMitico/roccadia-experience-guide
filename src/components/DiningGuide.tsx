import React, { useState } from 'react';
import { MapPin, Navigation, ArrowRight } from 'lucide-react';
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
    <section className="space-y-10 animate-fade-in">
      
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-3 px-1">
        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#963E27] uppercase">
          Gastronomia & Aperitivi • Dintorni
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#2D2A26] font-normal leading-tight">
          I Ristoranti & Bar Selezionati
        </h2>
        <p className="text-sm sm:text-base text-[#736E65] font-light leading-relaxed">
          Dalla colazione con granita e cannoli a Lentini, all'aperifish di fronte al fiordo di Brucoli, fino ai celebri Pizzoli cotti a legna di Sortino.
        </p>
      </div>

      {/* Town filter pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'Tutti i Locali' },
          { id: 'in_tenuta', label: 'In Tenuta (0 km)' },
          { id: 'brucoli', label: 'Brucoli (Pesce & Tramonto)' },
          { id: 'agnone', label: 'Agnone Bagni (Sul Mare)' },
          { id: 'lentini', label: 'Lentini (Granite & Dolci)' },
          { id: 'sortino', label: 'Sortino (I Famosi Pizzoli)' }
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setFilterTown(btn.id as any)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              filterTown === btn.id
                ? 'bg-[#2D2A26] text-white shadow-sm'
                : 'bg-[#F5F2EB] text-[#524D45] hover:bg-[#EAE4D9] border border-[#2D2A26]/10'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Editorial Dining Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDining.map((spot) => (
          <article 
            key={spot.id}
            className="p-8 rounded-[2rem] bg-[#F5F2EB] border border-[#2D2A26]/10 editorial-card flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-semibold tracking-widest text-[#963E27] uppercase block mb-1">
                    <MapPin className="w-3 h-3 inline mr-1" />
                    {spot.distanceKm === 0 ? 'In Tenuta • 0 km' : `${spot.distanceKm} km • ${spot.driveTimeMinutes} min`}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#2D2A26] font-normal leading-snug">
                    {spot.title}
                  </h3>
                  <p className="text-xs text-[#736E65] font-light mt-0.5">
                    {spot.town} • {spot.subtitle}
                  </p>
                </div>
                {spot.priceLevel && (
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#2D2A26]/10 text-xs font-medium text-[#2D2A26]">
                    {spot.priceLevel}
                  </span>
                )}
              </div>

              <p className="text-sm text-[#524D45] font-light leading-relaxed">
                {spot.description}
              </p>

              {/* Recommended venue & dish */}
              {spot.recommendedVenueOrDish && (
                <div className="p-4 rounded-2xl bg-white border border-[#2D2A26]/10 text-xs space-y-1">
                  <span className="text-[#963E27] font-medium block">Piatto o Locale consigliato:</span>
                  <p className="text-[#2D2A26] font-light">{spot.recommendedVenueOrDish}</p>
                </div>
              )}

              {/* Must-eats */}
              <div className="space-y-1 pt-1 text-xs text-[#736E65] font-light">
                {spot.mustDoOrEat.map((dish, i) => (
                  <div key={i} className="flex items-start">
                    <span className="text-[#963E27] mr-2">•</span>
                    <span>{dish}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom action */}
            <div className="pt-4 border-t border-[#2D2A26]/10 flex items-center justify-between">
              <span className="text-xs text-[#736E65] font-light">
                {spot.timeSlot.includes('tramonto') ? 'Ideale al tramonto o sera' : 'Giorno & Sera'}
              </span>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(spot.googleMapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-medium text-[#2D2A26] hover:text-[#963E27] transition-colors group/nav"
              >
                <span>Indicazioni Mappa</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-nav/translate-x-0.5 transition-transform" />
              </a>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
};

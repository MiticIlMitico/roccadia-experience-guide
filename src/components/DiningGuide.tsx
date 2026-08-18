import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, ArrowRight, X, Clock, Car, BookOpen, Utensils, Info } from 'lucide-react';
import { ALL_SPOTS } from '../data/roccadiaData';
import { Spot } from '../types';

export const DiningGuide: React.FC = () => {
  const [filterTown, setFilterTown] = useState<'all' | 'in_tenuta' | 'brucoli' | 'agnone' | 'lentini' | 'sortino'>('all');
  const [selectedSpotForModal, setSelectedSpotForModal] = useState<Spot | null>(null);

  const diningSpots = ALL_SPOTS.filter((s) => s.type === 'ristoranti_aperitivi');

  const filteredDining = diningSpots.filter((s) => {
    if (filterTown === 'in_tenuta') return s.distanceKm === 0;
    if (filterTown === 'brucoli') return s.town.toLowerCase().includes('brucoli');
    if (filterTown === 'agnone') return s.town.toLowerCase().includes('agnone');
    if (filterTown === 'lentini') return s.town.toLowerCase().includes('lentini') || s.town.toLowerCase().includes('carlentini');
    if (filterTown === 'sortino') return s.town.toLowerCase().includes('sortino');
    return true;
  });

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSpotForModal(null);
    };
    if (selectedSpotForModal) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedSpotForModal]);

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
          Dalla colazione con granita e cannoli a Lentini, all'aperifish di fronte al fiordo di Brucoli, fino ai celebri Pizzoli cotti a legna di Sortino. Clicca su qualsiasi locale per i dettagli.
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
            onClick={() => setSelectedSpotForModal(spot)}
            className="p-8 rounded-[2rem] bg-[#F5F2EB] border border-[#2D2A26]/10 editorial-card flex flex-col justify-between space-y-6 cursor-pointer hover:border-[#963E27]/40 transition-colors"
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
              <span className="text-xs font-medium text-[#2D2A26] group-hover:text-[#963E27] flex items-center">
                <span>Vedi dettagli & orari</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
              </span>

              <span className="inline-flex items-center text-xs font-medium text-[#736E65]">
                <Navigation className="w-3.5 h-3.5 mr-1 text-[#963E27]" />
                Mappa
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Dining Detail Modal */}
      {selectedSpotForModal && (
        <div 
          onClick={() => setSelectedSpotForModal(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] rounded-[2.5rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#2D2A26]/10 relative animate-fade-in"
          >
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedSpotForModal(null)}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Header if photo present */}
            {selectedSpotForModal.photoUrl ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE4D9]">
                <img
                  src={selectedSpotForModal.photoUrl}
                  alt={selectedSpotForModal.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-medium tracking-wider uppercase inline-block mb-1">
                    {selectedSpotForModal.distanceKm === 0 ? 'In Tenuta Roccadia' : `${selectedSpotForModal.town} • ${selectedSpotForModal.distanceKm} km`}
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight text-[#FAF8F5]">
                    {selectedSpotForModal.title}
                  </h2>
                </div>
              </div>
            ) : (
              <div className="p-8 pb-4 border-b border-[#2D2A26]/10">
                <span className="text-xs font-semibold text-[#963E27] tracking-widest uppercase block mb-1">
                  {selectedSpotForModal.town} • {selectedSpotForModal.distanceKm === 0 ? 'In Tenuta' : `${selectedSpotForModal.distanceKm} km`}
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#2D2A26] font-normal">
                  {selectedSpotForModal.title}
                </h2>
              </div>
            )}

            {/* Modal Body & Deep-Dives */}
            <div className="p-6 sm:p-8 space-y-6 text-[#2D2A26]">
              
              <div className="space-y-2">
                <span className="text-[10px] font-semibold tracking-widest text-[#736E65] uppercase block">
                  Descrizione & Cucina
                </span>
                <p className="text-sm sm:text-base text-[#524D45] font-light leading-relaxed">
                  {selectedSpotForModal.description}
                </p>
              </div>

              {/* History / Curiosity Deep Dive */}
              {selectedSpotForModal.curiosityHistory && (
                <div className="p-5 rounded-2xl bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-1.5">
                  <span className="text-xs font-semibold text-[#963E27] tracking-wider uppercase flex items-center">
                    <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                    Tradizione & Curiosità del Locale
                  </span>
                  <p className="text-xs text-[#524D45] font-light leading-relaxed">
                    {selectedSpotForModal.curiosityHistory}
                  </p>
                </div>
              )}

              {/* Recommended Venue & Dishes */}
              <div className="p-5 rounded-2xl bg-white border border-[#2D2A26]/10 space-y-2.5">
                <span className="text-xs font-semibold text-[#2D2A26] tracking-wider uppercase block">
                  Specialità consigliate da ordinare:
                </span>
                <ul className="space-y-1.5 text-xs text-[#524D45] font-light">
                  {selectedSpotForModal.mustDoOrEat.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-[#963E27] font-bold mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Deep Dive Grid: Best Time & Parking */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {selectedSpotForModal.bestTime && (
                  <div className="p-4 rounded-2xl bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-1">
                    <span className="text-[#963E27] font-medium flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1.5" />
                      Miglior Orario:
                    </span>
                    <p className="text-[#524D45] font-light">{selectedSpotForModal.bestTime}</p>
                  </div>
                )}

                {selectedSpotForModal.parkingTips && (
                  <div className="p-4 rounded-2xl bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-1">
                    <span className="text-[#736E65] font-medium flex items-center">
                      <Car className="w-3.5 h-3.5 mr-1.5 text-[#963E27]" />
                      Parcheggio:
                    </span>
                    <p className="text-[#524D45] font-light">{selectedSpotForModal.parkingTips}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#2D2A26]/10">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(selectedSpotForModal.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-[#2D2A26] hover:bg-[#1E293B] text-white font-medium text-xs text-center transition-colors shadow-md flex items-center justify-center"
                >
                  <Navigation className="w-4 h-4 mr-2 text-[#D9A05B]" />
                  Avvia Navigatore Google Maps
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};

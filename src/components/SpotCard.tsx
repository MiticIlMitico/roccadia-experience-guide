import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Sparkles, ArrowRight, X, Clock, Car, Info, BookOpen } from 'lucide-react';
import { Spot } from '../types';

interface SpotCardProps {
  spot: Spot;
}

export const SpotCard: React.FC<SpotCardProps> = ({ spot }) => {
  const [showModal, setShowModal] = useState(false);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowModal(false);
    };
    if (showModal) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showModal]);

  return (
    <>
      <article 
        onClick={() => setShowModal(true)}
        className="group bg-[#F5F2EB] rounded-[2rem] overflow-hidden border border-[#2D2A26]/10 editorial-card flex flex-col justify-between h-full cursor-pointer transition-all duration-300 hover:border-[#963E27]/40"
      >
        
        {/* Photo Container */}
        {spot.photoUrl ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D9]">
            <img
              src={spot.photoUrl}
              alt={spot.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Distance Pill Minimal */}
            <div className="absolute top-3.5 left-3.5">
              <span className="px-3 py-1 rounded-full text-[11px] font-medium tracking-wide bg-black/50 backdrop-blur-md text-white border border-white/10 flex items-center">
                <MapPin className="w-3 h-3 mr-1 text-[#D9A05B]" />
                {spot.distanceKm === 0 ? 'In Tenuta' : `${spot.distanceKm} km • ${spot.driveTimeMinutes} min`}
              </span>
            </div>

            <div className="absolute bottom-3 left-3.5 right-3.5 flex justify-between items-center text-xs text-white/90">
              <span className="font-light truncate">{spot.town}</span>
              {spot.priceLevel && (
                <span className="text-amber-200 font-medium">{spot.priceLevel}</span>
              )}
            </div>
          </div>
        ) : (
          <div className="p-4 bg-gradient-to-r from-[#FAF8F5] to-[#F5F2EB] border-b border-[#2D2A26]/5 flex justify-between items-center text-xs">
            <span className="text-[#963E27] font-medium tracking-wide flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {spot.distanceKm === 0 ? 'In Tenuta' : `${spot.distanceKm} km (${spot.driveTimeMinutes} min)`}
            </span>
            <span className="text-[10px] text-[#736E65] uppercase tracking-wider font-semibold">
              {spot.town}
            </span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold tracking-widest text-[#736E65] uppercase block">
              {spot.town}
            </span>

            <h3 className="font-editorial text-2xl text-[#2D2A26] font-normal leading-snug group-hover:text-[#963E27] transition-colors">
              {spot.title}
            </h3>

            <p className="text-xs text-[#524D45] font-light line-clamp-3 leading-relaxed pt-1">
              {spot.description}
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-1 pt-1">
            {spot.mustDoOrEat.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-start text-xs text-[#736E65] font-light">
                <span className="text-[#963E27] mr-2">•</span>
                <span className="line-clamp-1">{item}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-[#2D2A26]/10 flex items-center justify-between">
            <span className="text-xs font-medium text-[#2D2A26] group-hover:text-[#963E27] transition-colors flex items-center">
              <span>Approfondisci dettagli</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
            </span>

            <span className="inline-flex items-center text-xs font-medium text-[#736E65]">
              <Navigation className="w-3 h-3 mr-1 text-[#963E27]" />
              Mappa
            </span>
          </div>
        </div>
      </article>

      {/* Editorial Detail Modal */}
      {showModal && (
        <div 
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] rounded-[2.5rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#2D2A26]/10 relative animate-fade-in"
          >
            
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Header if photo present */}
            {spot.photoUrl ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE4D9]">
                <img
                  src={spot.photoUrl}
                  alt={spot.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-medium tracking-wider uppercase inline-block mb-1">
                    {spot.distanceKm === 0 ? 'In Tenuta Roccadia' : `${spot.town} • ${spot.distanceKm} km`}
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight text-[#FAF8F5]">
                    {spot.title}
                  </h2>
                </div>
              </div>
            ) : (
              <div className="p-8 pb-4 border-b border-[#2D2A26]/10">
                <span className="text-xs font-semibold text-[#963E27] tracking-widest uppercase block mb-1">
                  {spot.town} • {spot.distanceKm === 0 ? 'In Tenuta' : `${spot.distanceKm} km`}
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#2D2A26] font-normal">
                  {spot.title}
                </h2>
              </div>
            )}

            {/* Modal Body & Deep-Dives */}
            <div className="p-6 sm:p-8 space-y-6 text-[#2D2A26]">
              
              {/* Description */}
              <div className="space-y-2">
                <span className="text-[10px] font-semibold tracking-widest text-[#736E65] uppercase block">
                  Descrizione & Esperienza
                </span>
                <p className="text-sm sm:text-base text-[#524D45] font-light leading-relaxed">
                  {spot.description}
                </p>
              </div>

              {/* History / Curiosity Deep Dive if present */}
              {spot.curiosityHistory && (
                <div className="p-5 rounded-2xl bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-1.5">
                  <span className="text-xs font-semibold text-[#963E27] tracking-wider uppercase flex items-center">
                    <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                    Storia, Tradizione & Curiosità
                  </span>
                  <p className="text-xs text-[#524D45] font-light leading-relaxed">
                    {spot.curiosityHistory}
                  </p>
                </div>
              )}

              {/* Highlights & Specialities */}
              <div className="p-5 rounded-2xl bg-white border border-[#2D2A26]/10 space-y-2.5">
                <span className="text-xs font-semibold text-[#2D2A26] tracking-wider uppercase block">
                  Cosa fare, vedere o ordinare:
                </span>
                <ul className="space-y-1.5 text-xs text-[#524D45] font-light">
                  {spot.mustDoOrEat.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-[#963E27] font-bold mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Deep Dive Grid: Best Time & Parking */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {spot.bestTime && (
                  <div className="p-4 rounded-2xl bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-1">
                    <span className="text-[#963E27] font-medium flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1.5" />
                      Miglior Orario:
                    </span>
                    <p className="text-[#524D45] font-light">{spot.bestTime}</p>
                  </div>
                )}

                {spot.parkingTips && (
                  <div className="p-4 rounded-2xl bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-1">
                    <span className="text-[#736E65] font-medium flex items-center">
                      <Car className="w-3.5 h-3.5 mr-1.5 text-[#963E27]" />
                      Parcheggio & Accesso:
                    </span>
                    <p className="text-[#524D45] font-light">{spot.parkingTips}</p>
                  </div>
                )}
              </div>

              {/* Practical Tip */}
              {spot.practicalTips && (
                <div className="p-4 rounded-2xl bg-white border border-[#2D2A26]/10 space-y-1 text-xs">
                  <span className="text-[#736E65] font-medium flex items-center">
                    <Info className="w-3.5 h-3.5 mr-1.5 text-[#963E27]" />
                    Consiglio Pratico:
                  </span>
                  <p className="text-[#524D45] font-light">{spot.practicalTips}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#2D2A26]/10 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(spot.googleMapsQuery)}`}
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
    </>
  );
};

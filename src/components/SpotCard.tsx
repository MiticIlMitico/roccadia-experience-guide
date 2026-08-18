import React, { useState } from 'react';
import { MapPin, Navigation, Sparkles, ArrowRight, Check, X } from 'lucide-react';
import { Spot } from '../types';

interface SpotCardProps {
  spot: Spot;
  isCompleted: boolean;
  onToggleCompleted: (id: string) => void;
}

export const SpotCard: React.FC<SpotCardProps> = ({
  spot,
  isCompleted,
  onToggleCompleted
}) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <article className="group bg-[#F5F2EB] rounded-[2rem] overflow-hidden border border-[#2D2A26]/10 editorial-card flex flex-col justify-between h-full">
        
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

            {/* Favorite toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompleted(spot.id);
              }}
              className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-[#963E27] text-white shadow-md'
                  : 'bg-black/40 hover:bg-black/60 text-white/80 backdrop-blur-sm'
              }`}
            >
              <Check className="w-4 h-4" />
            </button>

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
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompleted(spot.id);
              }}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isCompleted ? 'bg-[#963E27] text-white' : 'bg-black/5 text-[#736E65] hover:bg-black/10'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
            </button>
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
            <button
              onClick={() => setShowModal(true)}
              className="text-xs font-medium text-[#2D2A26] hover:text-[#963E27] transition-colors flex items-center cursor-pointer group/btn"
            >
              <span>Dettagli</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-btn/translate-x-0.5" />
            </button>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(spot.googleMapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-medium text-[#736E65] hover:text-[#2D2A26] transition-colors"
            >
              <Navigation className="w-3 h-3 mr-1 text-[#963E27]" />
              Mappa
            </a>
          </div>
        </div>
      </article>

      {/* Editorial Detail Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FAF8F5] rounded-[2.5rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#2D2A26]/10 relative">
            
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Header if photo present */}
            {spot.photoUrl && (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE4D9]">
                <img
                  src={spot.photoUrl}
                  alt={spot.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
                  <span className="text-xs text-amber-200 font-light">{spot.town}</span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight">
                    {spot.title}
                  </h2>
                </div>
              </div>
            )}

            {/* Modal Content */}
            <div className="p-8 space-y-6">
              {!spot.photoUrl && (
                <div className="space-y-1 border-b border-[#2D2A26]/10 pb-4">
                  <span className="text-xs text-[#736E65] font-light">{spot.town}</span>
                  <h2 className="font-editorial text-3xl sm:text-4xl text-[#2D2A26] font-normal">
                    {spot.title}
                  </h2>
                </div>
              )}

              <p className="text-sm sm:text-base text-[#524D45] font-light leading-relaxed">
                {spot.description}
              </p>

              {/* Highlights Box */}
              <div className="p-5 rounded-2xl bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-2">
                <span className="text-xs font-semibold text-[#963E27] tracking-wider uppercase block">
                  Cosa fare o assaggiare:
                </span>
                <ul className="space-y-1.5 text-xs text-[#2D2A26] font-light">
                  {spot.mustDoOrEat.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-[#963E27] mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Tips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {spot.recommendedVenueOrDish && (
                  <div className="p-4 rounded-2xl bg-white border border-[#2D2A26]/10 space-y-1">
                    <span className="text-[#963E27] font-medium block">Punto / Locale:</span>
                    <p className="text-[#524D45] font-light">{spot.recommendedVenueOrDish}</p>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-white border border-[#2D2A26]/10 space-y-1">
                  <span className="text-[#736E65] font-medium block">Consiglio pratico:</span>
                  <p className="text-[#524D45] font-light">{spot.practicalTips}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-[#2D2A26]/10 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(spot.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-5 rounded-full bg-[#2D2A26] hover:bg-[#1E293B] text-white font-medium text-xs text-center transition-colors shadow-sm flex items-center justify-center"
                >
                  <Navigation className="w-4 h-4 mr-1.5" />
                  Apri su Google Maps
                </a>

                <button
                  onClick={() => onToggleCompleted(spot.id)}
                  className={`py-3 px-5 rounded-full font-medium text-xs transition-colors flex items-center justify-center cursor-pointer ${
                    isCompleted
                      ? 'bg-[#963E27] text-white'
                      : 'bg-white hover:bg-[#F5F2EB] text-[#2D2A26] border border-[#2D2A26]/15'
                  }`}
                >
                  <Check className="w-4 h-4 mr-1.5" />
                  {isCompleted ? 'Salvato tra i Preferiti ✓' : 'Salva tra i Preferiti'}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
};

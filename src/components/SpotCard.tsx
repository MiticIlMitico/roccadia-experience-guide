import React, { useState } from 'react';
import { MapPin, Clock, Car, Sparkles, ChevronRight, Check, Utensils, Anchor, Target, Trees, X, Navigation } from 'lucide-react';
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tenuta_sport':
        return <Target className="w-3.5 h-3.5 mr-1 text-[#963E27]" />;
      case 'mare_calette':
        return <Anchor className="w-3.5 h-3.5 mr-1 text-sky-600" />;
      case 'ristoranti_aperitivi':
        return <Utensils className="w-3.5 h-3.5 mr-1 text-[#D9A05B]" />;
      default:
        return <Trees className="w-3.5 h-3.5 mr-1 text-[#4A5D4E]" />;
    }
  };

  const getDistanceBadge = () => {
    if (spot.distanceKm === 0) {
      return { text: "In Tenuta (0 km)", class: "bg-[#4A5D4E]/10 text-[#4A5D4E] border-[#4A5D4E]/30" };
    }
    return { text: `${spot.distanceKm} km • ${spot.driveTimeMinutes} min`, class: "bg-[#963E27]/10 text-[#963E27] border-[#963E27]/30" };
  };

  const distBadge = getDistanceBadge();

  return (
    <>
      <div className="bg-[#F7F3EB] rounded-3xl overflow-hidden border border-[#963E27]/15 card-elevation flex flex-col justify-between h-full group hover:border-[#963E27]/40 transition-all duration-300">
        
        {/* Top Header / Image if available */}
        {spot.photoUrl ? (
          <div className="relative h-48 w-full overflow-hidden bg-slate-800">
            <img
              src={spot.photoUrl}
              alt={spot.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

            {/* Distance badge */}
            <div className="absolute top-3 left-3">
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold border backdrop-blur-md bg-black/60 text-white border-white/20 flex items-center`}>
                <MapPin className="w-3 h-3 mr-1 text-[#D9A05B]" />
                {distBadge.text}
              </span>
            </div>

            {/* Checklist Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompleted(spot.id);
              }}
              className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                isCompleted
                  ? 'bg-emerald-600 text-white shadow-lg scale-110'
                  : 'bg-black/40 hover:bg-black/60 text-white/80 backdrop-blur-sm'
              }`}
              title={isCompleted ? "Completato! Clicca per togliere" : "Aggiungi alla lista"}
            >
              <Check className="w-4 h-4" />
            </button>

            {/* Town label */}
            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-xs text-white">
              <span className="font-semibold text-amber-200 truncate flex items-center">
                {getTypeIcon(spot.type)}
                {spot.town}
              </span>
              {spot.priceLevel && (
                <span className="bg-black/60 px-2 py-0.5 rounded text-[11px] font-bold text-amber-300">
                  {spot.priceLevel}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="p-4 bg-gradient-to-r from-[#963E27]/10 via-[#D9A05B]/10 to-transparent border-b border-[#963E27]/10 flex justify-between items-center">
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${distBadge.class} flex items-center`}>
              <MapPin className="w-3 h-3 mr-1" />
              {distBadge.text}
            </span>

            <div className="flex items-center space-x-2">
              {spot.priceLevel && (
                <span className="px-2 py-0.5 rounded-md bg-white border text-xs font-bold text-slate-700">
                  {spot.priceLevel}
                </span>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleCompleted(spot.id);
                }}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Card Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center text-xs font-bold text-[#4A5D4E] mb-1">
              {!spot.photoUrl && getTypeIcon(spot.type)}
              <span>{spot.town}</span>
            </div>
            
            <h3 className="font-serif font-bold text-lg text-[#1E293B] group-hover:text-[#963E27] transition-colors leading-snug">
              {spot.title}
            </h3>

            <p className="text-xs font-semibold text-slate-600 mt-1 mb-2.5">
              {spot.subtitle}
            </p>

            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
              {spot.description}
            </p>
          </div>

          {/* Key highlights / must do */}
          <div className="space-y-1.5 bg-white/70 p-3 rounded-2xl border border-[#963E27]/10">
            <span className="text-[10px] font-extrabold text-[#963E27] uppercase tracking-wider block mb-1">
              Cosa fare o assaggiare:
            </span>
            {spot.mustDoOrEat.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-start text-[11px] text-slate-800">
                <Sparkles className="w-3 h-3 text-[#D9A05B] mr-1.5 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{item}</span>
              </div>
            ))}
          </div>

          {/* Bottom Card Actions */}
          <div className="pt-3 border-t border-[#963E27]/10 flex items-center justify-between">
            <button
              onClick={() => setShowModal(true)}
              className="text-xs font-bold text-[#963E27] hover:underline flex items-center"
            >
              <span>Vedi Piano & Dettagli</span>
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </button>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(spot.googleMapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-[#4A5D4E] hover:bg-[#354438] text-white text-xs font-bold transition-colors flex items-center shadow-sm"
            >
              <Navigation className="w-3 h-3 mr-1" />
              Mappa
            </a>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#963E27]/20 relative">
            
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/70 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header banner */}
            <div className="p-6 bg-[#1E293B] text-white rounded-t-3xl relative overflow-hidden">
              {spot.photoUrl && (
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
                  style={{ backgroundImage: `url('${spot.photoUrl}')` }}
                />
              )}
              <div className="relative space-y-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#D9A05B]/30 text-amber-200 border border-[#D9A05B]/40">
                  <MapPin className="w-3 h-3 mr-1" />
                  {distBadge.text} • {spot.town}
                </span>
                <h2 className="font-serif font-bold text-2xl text-white">
                  {spot.title}
                </h2>
                <p className="text-xs text-slate-300">
                  {spot.subtitle}
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-[#963E27] tracking-wider uppercase mb-1.5">
                  Descrizione & Contesto
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {spot.description}
                </p>
              </div>

              {/* Must Do Checklist */}
              <div className="bg-[#F7F3EB] p-5 rounded-2xl border border-[#963E27]/15 space-y-2.5">
                <h4 className="text-xs font-bold text-[#4A5D4E] uppercase tracking-wider flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#D9A05B]" />
                  Attività & Specialità Consigliate
                </h4>
                <ul className="space-y-2">
                  {spot.mustDoOrEat.map((item, idx) => (
                    <li key={idx} className="flex items-start text-xs text-slate-800 font-medium">
                      <span className="w-2 h-2 rounded-full bg-[#963E27] mr-2.5 mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tips & Recommended Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {spot.recommendedVenueOrDish && (
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                    <span className="font-bold text-[#963E27] block mb-1">
                      Locale / Punto Consigliato:
                    </span>
                    <p className="text-slate-700 font-semibold">
                      {spot.recommendedVenueOrDish}
                    </p>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="font-bold text-[#4A5D4E] block mb-1">
                    Consiglio Pratico:
                  </span>
                  <p className="text-slate-700">
                    {spot.practicalTips}
                  </p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(spot.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#4A5D4E] hover:bg-[#354438] text-white font-bold text-xs text-center shadow-md flex items-center justify-center"
                >
                  <Navigation className="w-4 h-4 mr-1.5" />
                  Avvia Navigatore Google Maps
                </a>

                <button
                  onClick={() => onToggleCompleted(spot.id)}
                  className={`py-3 px-4 rounded-xl font-bold text-xs transition-colors flex items-center justify-center ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#963E27] hover:bg-[#732E1C] text-white'
                  }`}
                >
                  <Check className="w-4 h-4 mr-1.5" />
                  {isCompleted ? 'Salvato nei Preferiti ✓' : 'Aggiungi ai Preferiti'}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
};

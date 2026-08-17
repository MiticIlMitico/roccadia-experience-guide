import React, { useState } from 'react';
import { MapPin, Clock, Car, Sparkles, ChevronRight, Check, Info, ShieldCheck, X } from 'lucide-react';
import { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
  isCompleted: boolean;
  onToggleCompleted: (id: string) => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  isCompleted,
  onToggleCompleted
}) => {
  const [showModal, setShowModal] = useState(false);

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'in_tenuta':
        return { label: 'In Tenuta', bg: 'bg-[#4A5D4E]/15 text-[#4A5D4E] border-[#4A5D4E]/30' };
      case 'nei_dintorni_vicini':
        return { label: 'Nei Dintorni (< 35 min)', bg: 'bg-[#963E27]/15 text-[#963E27] border-[#963E27]/30' };
      default:
        return { label: 'Gita di 1 Giorno', bg: 'bg-[#2C5282]/15 text-[#2C5282] border-[#2C5282]/30' };
    }
  };

  const catStyle = getCategoryBadge(experience.category);

  return (
    <>
      <div className="bg-[#F7F3EB] rounded-2xl overflow-hidden border border-[#963E27]/10 card-elevation flex flex-col justify-between h-full relative group">
        
        {/* Top Image Container */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-200">
          <img
            src={experience.photoUrl}
            alt={experience.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          {/* Category Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${catStyle.bg}`}>
              {catStyle.label}
            </span>
          </div>

          {/* Checklist Toggle Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompleted(experience.id);
            }}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-emerald-600 text-white shadow-md scale-110'
                : 'bg-black/40 hover:bg-black/60 text-white/80 backdrop-blur-sm'
            }`}
            title={isCompleted ? "Fatto! Clicca per deselezionare" : "Segna come completato"}
          >
            <Check className="w-4 h-4" />
          </button>

          {/* Distance & Time Pill */}
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-xs text-white">
            <span className="flex items-center font-medium bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg">
              <MapPin className="w-3.5 h-3.5 mr-1 text-[#D9A05B]" />
              {experience.distanceKm === 0 ? '0 km (In Tenuta)' : `${experience.distanceKm} km`}
            </span>

            {experience.requiresCar && (
              <span className="flex items-center font-medium bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg">
                <Car className="w-3.5 h-3.5 mr-1 text-amber-300" />
                {experience.driveTimeMinutes} min auto
              </span>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#1E293B] group-hover:text-[#963E27] transition-colors leading-snug mb-1">
              {experience.title}
            </h3>
            <p className="text-xs font-semibold text-[#4A5D4E] mb-3">
              {experience.subtitle}
            </p>
            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
              {experience.description}
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-1.5 mb-4">
            {experience.highlights.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-start text-[11px] text-slate-700">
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
              <span>Dettagli & Consigli</span>
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </button>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(experience.googleMapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#4A5D4E]/10 hover:bg-[#4A5D4E]/20 text-[#4A5D4E] text-xs font-bold transition-colors flex items-center"
            >
              <MapPin className="w-3 h-3 mr-1" />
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

            {/* Modal Image Header */}
            <div className="relative h-64 w-full bg-slate-300">
              <img
                src={experience.photoUrl}
                alt={experience.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${catStyle.bg}`}>
                  {catStyle.label}
                </span>
                <h2 className="font-serif font-bold text-2xl leading-tight">
                  {experience.title}
                </h2>
                <p className="text-xs text-amber-200 font-medium">
                  {experience.locationName}
                </p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-[#963E27] tracking-wider uppercase mb-1">
                  Descrizione Completa
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {experience.description}
                </p>
              </div>

              {/* Highlights List */}
              <div className="bg-[#F7F3EB] p-4 rounded-2xl border border-[#963E27]/10">
                <h4 className="text-xs font-bold text-[#4A5D4E] tracking-wider uppercase mb-2.5 flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#D9A05B]" />
                  Punti di Forza & Esperienze
                </h4>
                <ul className="space-y-2">
                  {experience.highlights.map((h, i) => (
                    <li key={i} className="flex items-start text-xs text-slate-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#963E27] mr-2.5 mt-1.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Tips Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                  <div className="flex items-center text-[#963E27] font-bold mb-1">
                    <Info className="w-4 h-4 mr-1.5" />
                    Consigli Pratici
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {experience.practicalTips}
                  </p>
                </div>

                {experience.recommendedGear && (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                    <div className="flex items-center text-[#4A5D4E] font-bold mb-1">
                      <ShieldCheck className="w-4 h-4 mr-1.5" />
                      Cosa Portare / Indossare
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {experience.recommendedGear}
                    </p>
                  </div>
                )}
              </div>

              {/* Booking info if available */}
              {experience.bookingInfo && (
                <div className="p-3 rounded-xl bg-slate-100 text-xs text-slate-700 flex items-center justify-between">
                  <span className="font-semibold text-slate-900">Modalità di Partecipazione:</span>
                  <span className="text-[#963E27] font-bold">{experience.bookingInfo}</span>
                </div>
              )}

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(experience.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#4A5D4E] hover:bg-[#354438] text-white font-bold text-xs text-center shadow-sm flex items-center justify-center"
                >
                  <MapPin className="w-4 h-4 mr-1.5" />
                  Apri Mappa Google & Navigatore
                </a>

                <button
                  onClick={() => {
                    onToggleCompleted(experience.id);
                  }}
                  className={`py-3 px-4 rounded-xl font-bold text-xs transition-colors flex items-center justify-center ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#963E27] hover:bg-[#732E1C] text-white'
                  }`}
                >
                  <Check className="w-4 h-4 mr-1.5" />
                  {isCompleted ? 'Aggiunta alla Checklist!' : 'Aggiungi alla Tua Checklist'}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
};

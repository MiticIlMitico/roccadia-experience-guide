import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Shirt, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { THREE_DAY_ITINERARY } from '../data/roccadiaData';

interface ItineraryThreeDaysProps {
  onSelectExperience?: (id: string) => void;
}

export const ItineraryThreeDays: React.FC<ItineraryThreeDaysProps> = () => {
  const [activeDay, setActiveDay] = useState<number>(1);

  const currentDayData = THREE_DAY_ITINERARY.find((d) => d.dayNumber === activeDay) || THREE_DAY_ITINERARY[0];

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="bg-[#1E293B] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
          style={{ backgroundImage: `url('/photos/roccadia_${activeDay === 1 ? '4' : activeDay === 2 ? '7' : '9'}.jpg')` }}
        />
        <div className="relative max-w-3xl space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D9A05B]/30 border border-[#D9A05B]/40 text-[#D9A05B] text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 mr-1.5" />
            Programma Master di 3 Giorni
          </span>
          <h2 className="font-serif font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FDFBF7]">
            L'Itinerario Ottimizzato Ora per Ora
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Studiato per bilanciare momenti di relax in agriturismo con uscite escursionistiche senza sovrapposizioni e riducendo al minimo i tempi in macchina.
          </p>
        </div>
      </div>

      {/* Day Selector Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {THREE_DAY_ITINERARY.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => setActiveDay(day.dayNumber)}
            className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
              activeDay === day.dayNumber
                ? 'bg-[#963E27] text-white border-[#963E27] shadow-lg scale-[1.02]'
                : 'bg-[#F7F3EB] text-[#1E293B] border-[#963E27]/15 hover:bg-[#963E27]/5'
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                activeDay === day.dayNumber ? 'bg-white/20 text-white' : 'bg-[#963E27]/10 text-[#963E27]'
              }`}>
                GIORNO {day.dayNumber}
              </span>
              <span className="text-[11px] opacity-80">{day.theme}</span>
            </div>
            <h3 className="font-serif font-bold text-sm leading-tight">
              {day.title.replace(`Giorno ${day.dayNumber}: `, '')}
            </h3>
          </button>
        ))}
      </div>

      {/* Active Day Detail Card */}
      <div className="bg-[#F7F3EB] p-6 md:p-8 rounded-3xl border border-[#963E27]/15 card-elevation space-y-6">
        
        {/* Day Header Banner */}
        <div className="border-b border-[#963E27]/15 pb-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
          <div>
            <span className="text-xs font-bold text-[#963E27] uppercase tracking-wider">
              Giorno {currentDayData.dayNumber} • {currentDayData.theme}
            </span>
            <h3 className="font-serif font-bold text-2xl text-[#1E293B] mt-0.5">
              {currentDayData.title}
            </h3>
            <p className="text-xs text-[#4A5D4E] font-semibold mt-1">
              "{currentDayData.tagline}"
            </p>
          </div>
        </div>

        {/* Timeline Steps */}
        <div className="relative border-l-2 border-[#963E27]/30 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-8 py-2">
          {currentDayData.steps.map((step, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Bullet */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-[#963E27] text-white flex items-center justify-center text-xs font-bold shadow-md">
                {idx + 1}
              </div>

              {/* Time Slot Pill */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1E293B] text-amber-300 text-xs font-bold">
                  <Clock className="w-3.5 h-3.5 mr-1" />
                  {step.timeSlot}
                </span>

                <span className="inline-flex items-center text-xs text-[#4A5D4E] font-semibold bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  <MapPin className="w-3 h-3 mr-1 text-[#963E27]" />
                  {step.location}
                </span>
              </div>

              {/* Step Content Box */}
              <div className="bg-white p-5 rounded-2xl border border-[#963E27]/10 shadow-sm space-y-3">
                <h4 className="font-serif font-bold text-lg text-[#1E293B] leading-snug">
                  {step.title}
                </h4>

                <p className="text-xs text-slate-700 leading-relaxed">
                  {step.description}
                </p>

                {/* Photo Preview if present */}
                {step.photoUrl && (
                  <div className="h-40 w-full rounded-xl overflow-hidden bg-slate-200">
                    <img
                      src={step.photoUrl}
                      alt={step.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Additional details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                  {step.gearNeeded && (
                    <div className="flex items-center text-slate-600 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                      <Shirt className="w-4 h-4 text-[#963E27] mr-2 shrink-0" />
                      <span className="text-[11px] leading-tight">
                        <strong className="text-slate-900">Abbigliamento:</strong> {step.gearNeeded}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center text-slate-600 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                    <Sparkles className="w-4 h-4 text-[#4A5D4E] mr-2 shrink-0" />
                    <span className="text-[11px] leading-tight">
                      <strong className="text-slate-900">Consiglio Segreto:</strong> {step.proTip}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Day Footer note */}
        <div className="p-4 rounded-2xl bg-white border border-[#963E27]/15 flex items-center justify-between text-xs text-slate-700">
          <span className="font-semibold">Hai completato le tappe del Giorno {currentDayData.dayNumber}?</span>
          <button
            onClick={() => setActiveDay(activeDay === 3 ? 1 : activeDay + 1)}
            className="px-4 py-2 rounded-xl bg-[#963E27] text-white font-bold hover:bg-[#732E1C] transition-colors flex items-center"
          >
            <span>Passa al Giorno {activeDay === 3 ? 1 : activeDay + 1}</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>

      </div>
    </section>
  );
};

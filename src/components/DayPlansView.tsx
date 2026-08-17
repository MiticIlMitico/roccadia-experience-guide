import React, { useState } from 'react';
import { Compass, Clock, MapPin, Sparkles, Navigation, ArrowRight, ShieldCheck, Sun } from 'lucide-react';
import { FULL_DAY_PLANS } from '../data/roccadiaData';

export const DayPlansView: React.FC = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(FULL_DAY_PLANS[0].id);

  const activePlan = FULL_DAY_PLANS.find((p) => p.id === selectedPlanId) || FULL_DAY_PLANS[0];

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#1E293B] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9A05B]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-3xl space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D9A05B]/30 border border-[#D9A05B]/40 text-[#D9A05B] text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 mr-1.5" />
            Piani Giornata Strutturati (&lt; 30 min)
          </span>
          <h2 className="font-serif font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FDFBF7]">
            Cosa Fare Durante il Giorno & la Sera
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Piani completi pensati per ogni momento della giornata: dalla colazione e attività del mattino al pranzo, relax pomeridiano, aperitivo al tramonto e cena tipica nel raggio di 25-30 minuti.
          </p>
        </div>
      </div>

      {/* Plan Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {FULL_DAY_PLANS.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelectedPlanId(plan.id)}
            className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
              selectedPlanId === plan.id
                ? 'bg-[#963E27] text-white border-[#963E27] shadow-xl scale-[1.02]'
                : 'bg-[#F7F3EB] text-[#1E293B] border-[#963E27]/15 hover:bg-[#963E27]/5'
            }`}
          >
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                  selectedPlanId === plan.id ? 'bg-white/20 text-white' : 'bg-[#963E27]/10 text-[#963E27]'
                }`}>
                  {plan.badge}
                </span>
                <span className="text-[11px] opacity-80 flex items-center font-bold">
                  <MapPin className="w-3 h-3 mr-0.5" />
                  ~{plan.totalKmEstimate} km
                </span>
              </div>
              <h3 className="font-serif font-bold text-sm leading-snug">
                {plan.name}
              </h3>
            </div>
            <p className={`text-[11px] mt-2 line-clamp-2 ${selectedPlanId === plan.id ? 'text-amber-200' : 'text-[#4A5D4E]'}`}>
              {plan.targetVibe}
            </p>
          </button>
        ))}
      </div>

      {/* Active Plan Timeline Details */}
      <div className="bg-[#F7F3EB] p-6 sm:p-8 rounded-3xl border border-[#963E27]/15 card-elevation space-y-6">
        
        <div className="border-b border-[#963E27]/15 pb-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
          <div>
            <span className="text-xs font-bold text-[#963E27] uppercase tracking-wider">
              {activePlan.badge} • Raggio massimo {activePlan.totalKmEstimate} km
            </span>
            <h3 className="font-serif font-bold text-2xl text-[#1E293B] mt-0.5">
              {activePlan.name}
            </h3>
            <p className="text-xs text-[#4A5D4E] font-semibold mt-1">
              "{activePlan.tagline}"
            </p>
          </div>
        </div>

        {/* Timeline Slots */}
        <div className="relative border-l-2 border-[#963E27]/30 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-8 py-2">
          {activePlan.slots.map((slot, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-[#963E27] text-white flex items-center justify-center text-xs font-bold shadow-md">
                {idx + 1}
              </div>

              {/* Period pill */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1E293B] text-amber-300 text-xs font-bold">
                  <Clock className="w-3.5 h-3.5 mr-1 text-[#D9A05B]" />
                  {slot.period}
                </span>

                <span className="inline-flex items-center text-xs text-[#4A5D4E] font-semibold bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  <MapPin className="w-3 h-3 mr-1 text-[#963E27]" />
                  {slot.townAndDistance}
                </span>
              </div>

              {/* Slot card */}
              <div className="bg-white p-5 rounded-2xl border border-[#963E27]/10 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="font-serif font-bold text-lg text-[#1E293B]">
                    {slot.title}
                  </h4>
                  <span className="text-xs font-bold text-[#963E27] bg-[#963E27]/10 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
                    {slot.spotName}
                  </span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">
                  {slot.description}
                </p>

                {/* Photo if present in selected photos */}
                {slot.photoUrl && (
                  <div className="h-44 w-full rounded-2xl overflow-hidden bg-slate-800">
                    <img
                      src={slot.photoUrl}
                      alt={slot.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}

                {/* Practical recommendation */}
                <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-xs flex items-start text-slate-800">
                  <Sparkles className="w-4 h-4 text-[#963E27] mr-2 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#963E27]">Cosa fare / ordinare sul posto: </strong>
                    <span>{slot.whatToOrderOrDo}</span>
                  </div>
                </div>

                {/* Quick Map Button */}
                <div className="pt-2 flex justify-end">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(slot.mapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#4A5D4E] hover:bg-[#354438] text-white text-xs font-bold transition-colors shadow-sm"
                  >
                    <Navigation className="w-3 h-3 mr-1" />
                    Apri Mappa & Navigatore
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

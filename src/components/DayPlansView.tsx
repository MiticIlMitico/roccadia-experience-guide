import React, { useState } from 'react';
import { Clock, MapPin, Navigation, ArrowRight, Sparkles, Compass } from 'lucide-react';
import { FULL_DAY_PLANS } from '../data/roccadiaData';

export const DayPlansView: React.FC = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(FULL_DAY_PLANS[0].id);

  const activePlan = FULL_DAY_PLANS.find((p) => p.id === selectedPlanId) || FULL_DAY_PLANS[0];

  return (
    <section className="space-y-12 animate-fade-in">
      
      {/* Editorial Section Header */}
      <div className="max-w-3xl space-y-3 px-1">
        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#963E27] uppercase">
          Curated Itineraries • Carlentini & Dintorni
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#2D2A26] font-normal leading-[1.05]">
          Piani di Giornata
        </h2>
        <p className="text-sm sm:text-base text-[#736E65] font-light leading-relaxed">
          Percorsi strutturati dalla prima luce del mattino alla notte, studiati per muoversi in totale armonia nel raggio di 25 minuti dalla tenuta.
        </p>
      </div>

      {/* Vertical Photo-Cards Carousel / Grid (Aspect Ratio 4:5 / 3:4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FULL_DAY_PLANS.map((plan) => {
          const isSelected = selectedPlanId === plan.id;
          return (
            <button
              key={plan.id}
              onClick={() => setSelectedPlanId(plan.id)}
              className={`group relative w-full aspect-[3/4] rounded-3xl overflow-hidden text-left transition-all duration-500 cursor-pointer ${
                isSelected
                  ? 'ring-2 ring-[#963E27] ring-offset-4 ring-offset-[#FAF8F5] shadow-2xl scale-[1.02]'
                  : 'opacity-85 hover:opacity-100 hover:scale-[1.01] shadow-md'
              }`}
            >
              {/* Full-bleed Cover Image */}
              <img
                src={plan.coverPhoto}
                alt={plan.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Gentle Vignette / Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity duration-300" />

              {/* Minimal Top Pill Badge */}
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-medium tracking-wide text-white border border-white/20">
                  {plan.badge}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-[11px] font-light text-white/90">
                  ~{plan.totalKmEstimate} km
                </span>
              </div>

              {/* Bottom Title & Selection Indicator */}
              <div className="absolute bottom-0 left-0 right-0 p-5 space-y-2 text-white">
                <h3 className="font-editorial text-2xl sm:text-3xl leading-tight font-normal text-[#FAF8F5]">
                  {plan.name}
                </h3>
                
                <div className="flex items-center justify-between text-xs text-white/70 pt-1">
                  <span className="font-light tracking-wide">{plan.targetVibe}</span>
                  <span className={`text-[11px] font-medium transition-all ${
                    isSelected ? 'text-[#D9A05B] underline' : 'group-hover:text-white'
                  }`}>
                    {isSelected ? 'In visione' : 'Esplora →'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Itinerary Clean Timeline View */}
      <div className="mt-14 space-y-10 pt-4 border-t border-[#2D2A26]/10">
        
        {/* Active Plan Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-semibold tracking-widest text-[#963E27] uppercase">
              {activePlan.badge} • Itinerario Dettagliato
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl text-[#2D2A26] font-normal">
              {activePlan.name}
            </h3>
            <p className="text-sm text-[#736E65] font-light italic">
              "{activePlan.tagline}"
            </p>
          </div>

          <div className="text-xs text-[#736E65] font-light flex items-center space-x-2">
            <span>Raggio complessivo:</span>
            <strong className="text-[#2D2A26] font-medium">{activePlan.totalKmEstimate} km di percorrenza</strong>
          </div>
        </div>

        {/* Streamlined Minimalist Editorial Timeline */}
        <div className="space-y-12">
          {activePlan.slots.map((slot, idx) => (
            <article 
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center group"
            >
              {/* Left: 16:9 Panoramic Rounded Image or Editorial Texture */}
              <div className="lg:col-span-5 relative w-full aspect-[16/9] rounded-3xl overflow-hidden bg-[#EAE4D9] shadow-sm">
                {slot.photoUrl ? (
                  <img
                    src={slot.photoUrl}
                    alt={slot.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#FAF8F5] to-[#F5F2EB] flex items-center justify-center p-6 border border-[#2D2A26]/5">
                    <div className="text-center space-y-1">
                      <Compass className="w-8 h-8 text-[#963E27]/40 mx-auto" />
                      <span className="font-editorial text-lg text-[#2D2A26]/70 block">
                        {slot.spotName}
                      </span>
                    </div>
                  </div>
                )}
                
                {/* Subtle Period Tag */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-[#2D2A26]/70 backdrop-blur-md text-[10px] font-medium tracking-wider uppercase text-white">
                    {slot.period}
                  </span>
                </div>
              </div>

              {/* Right: Clean Editorial Text Details */}
              <div className="lg:col-span-7 space-y-3.5">
                
                {/* Time & Distance Minimal Meta */}
                <div className="flex items-center space-x-4 text-xs text-[#736E65] font-light">
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1.5 text-[#963E27]/70" />
                    {slot.timeRange}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#963E27]/70" />
                    {slot.townAndDistance}
                  </span>
                </div>

                {/* Step Title */}
                <h4 className="font-editorial text-2xl sm:text-3xl text-[#2D2A26] font-normal leading-snug">
                  {slot.title}
                </h4>

                {/* Single Synthetic Sentence */}
                <p className="text-sm sm:text-base text-[#524D45] font-light leading-relaxed">
                  {slot.description}
                </p>

                {/* Essential Practical Tip & Navigation */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="text-[#736E65] font-light italic flex items-center">
                    <span className="text-[#963E27] font-medium mr-1.5">Nota pratica:</span>
                    <span>{slot.whatToOrderOrDo}</span>
                  </div>

                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(slot.mapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-medium text-[#963E27] hover:text-[#732E1C] transition-colors self-start sm:self-auto group/link"
                  >
                    <span>Apri su Mappa</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>

    </section>
  );
};

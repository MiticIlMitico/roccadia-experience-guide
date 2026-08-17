import React, { useState } from 'react';
import { Compass, Car, Sparkles, Filter, RefreshCw } from 'lucide-react';
import { Experience, LocationCategory, ExperienceVibe, TimeOfDay } from '../types';
import { ExperienceCard } from './ExperienceCard';

interface InteractivePlannerProps {
  experiences: Experience[];
  completedIds: string[];
  onToggleCompleted: (id: string) => void;
}

export const InteractivePlanner: React.FC<InteractivePlannerProps> = ({
  experiences,
  completedIds,
  onToggleCompleted
}) => {
  const [selectedCategory, setSelectedCategory] = useState<LocationCategory | 'all'>('all');
  const [selectedVibe, setSelectedVibe] = useState<ExperienceVibe | 'all'>('all');
  const [selectedTime, setSelectedTime] = useState<TimeOfDay | 'all'>('all');
  const [hasCar, setHasCar] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtering Logic
  const filteredExperiences = experiences.filter((exp) => {
    if (selectedCategory !== 'all' && exp.category !== selectedCategory) return false;
    if (selectedVibe !== 'all' && !exp.vibe.includes(selectedVibe)) return false;
    if (selectedTime !== 'all' && !exp.timeOfDay.includes(selectedTime)) return false;
    if (!hasCar && exp.requiresCar) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = exp.title.toLowerCase().includes(q);
      const matchDesc = exp.description.toLowerCase().includes(q);
      const matchSub = exp.subtitle.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchSub) return false;
    }
    return true;
  });

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedVibe('all');
    setSelectedTime('all');
    setHasCar(true);
    setSearchQuery('');
  };

  return (
    <section className="space-y-6">
      {/* Interactive Controls Panel */}
      <div className="bg-[#F7F3EB] p-6 rounded-3xl border border-[#963E27]/15 card-elevation">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center space-x-2 text-[#963E27] font-bold text-xs uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4 text-[#D9A05B]" />
              <span>Cosa fare oggi? Planner Dinamico</span>
            </div>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-[#1E293B]">
              Esplora per Posizione, Mood & Orario
            </h2>
          </div>

          {/* Reset Filters button */}
          {(selectedCategory !== 'all' || selectedVibe !== 'all' || selectedTime !== 'all' || !hasCar || searchQuery) && (
            <button
              onClick={resetFilters}
              className="self-start md:self-auto px-3.5 py-1.5 rounded-xl bg-[#963E27]/10 hover:bg-[#963E27]/20 text-[#963E27] text-xs font-bold transition-colors flex items-center"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              Azzera Filtri
            </button>
          )}
        </div>

        {/* Filter Rows */}
        <div className="space-y-4 text-xs">
          
          {/* Search bar */}
          <div>
            <input
              type="text"
              placeholder="Cerca attività (es. tiro carabina, cavalli, Brucoli, Ortigia, Etna...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#963E27]/20 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#963E27]/40 shadow-sm"
            />
          </div>

          {/* Location Category Tabs */}
          <div>
            <span className="block font-bold text-slate-700 mb-2">Dove vuoi andare?</span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Tutte le Esperienze' },
                { id: 'in_tenuta', label: 'In Tenuta Roccadia' },
                { id: 'nei_dintorni_vicini', label: 'Nei Dintorni (< 35 min)' },
                { id: 'gita_giornata', label: 'Gita di una Giornata (Etna)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id as any)}
                  className={`px-3.5 py-2 rounded-xl font-bold transition-all ${
                    selectedCategory === tab.id
                      ? 'bg-[#963E27] text-white shadow-md'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vibe & Time Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            
            {/* Vibe Select */}
            <div>
              <span className="block font-bold text-slate-700 mb-1.5">Mood / Esperienza</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Tutti i mood' },
                  { id: 'relax', label: 'Relax & SPA' },
                  { id: 'avventura', label: 'Avventura & Sport' },
                  { id: 'food', label: 'Cibo & Vino' },
                  { id: 'cultura', label: 'Cultura' }
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVibe(v.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedVibe === v.id
                        ? 'bg-[#4A5D4E] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Time of Day */}
            <div>
              <span className="block font-bold text-slate-700 mb-1.5">Momento della Giornata</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Qualsiasi orario' },
                  { id: 'mattina', label: 'Mattina' },
                  { id: 'pomeriggio', label: 'Pomeriggio' },
                  { id: 'sera', label: 'Sera / Notte' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTime(t.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedTime === t.id
                        ? 'bg-[#D9A05B] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Car Toggle */}
            <div className="flex flex-col justify-end">
              <span className="block font-bold text-slate-700 mb-1.5">Disponibilità Auto</span>
              <button
                onClick={() => setHasCar(!hasCar)}
                className={`w-full py-2 px-3 rounded-xl border flex items-center justify-between font-semibold transition-colors ${
                  hasCar
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                <span className="flex items-center">
                  <Car className="w-4 h-4 mr-2" />
                  {hasCar ? 'Ho la macchina a disposizione' : 'Solo attività a piedi in tenuta'}
                </span>
                <span className="text-[11px] font-bold underline">Modifica</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Results Count & Grid */}
      <div>
        <div className="flex justify-between items-center mb-4 px-2">
          <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Mostrando <span className="text-[#963E27] font-extrabold">{filteredExperiences.length}</span> attività trovate
          </p>

          {completedIds.length > 0 && (
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              {completedIds.length} esperienze nel tuo salvadanaio
            </span>
          )}
        </div>

        {filteredExperiences.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-3">
            <Filter className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-serif font-bold text-lg text-slate-700">Nessuna attività trovata con questi filtri</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Prova ad azzerare i filtri o ad attivare la disponibilità dell'auto per visualizzare tutte le mete.
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-[#963E27] text-white text-xs font-bold rounded-xl shadow-sm"
            >
              Azzera Tutti i Filtri
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiences.map((exp) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                isCompleted={completedIds.includes(exp.id)}
                onToggleCompleted={onToggleCompleted}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

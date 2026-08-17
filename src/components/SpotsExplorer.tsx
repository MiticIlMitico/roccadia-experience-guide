import React, { useState } from 'react';
import { Filter, Search, RefreshCw, MapPin, Compass, Utensils, Anchor, Target, Trees } from 'lucide-react';
import { Spot, LocationCategory, ExperienceType, ExperienceTimeSlot } from '../types';
import { SpotCard } from './SpotCard';

interface SpotsExplorerProps {
  spots: Spot[];
  completedIds: string[];
  onToggleCompleted: (id: string) => void;
}

export const SpotsExplorer: React.FC<SpotsExplorerProps> = ({
  spots,
  completedIds,
  onToggleCompleted
}) => {
  const [selectedCategory, setSelectedCategory] = useState<LocationCategory | 'all'>('all');
  const [selectedType, setSelectedType] = useState<ExperienceType | 'all'>('all');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<ExperienceTimeSlot | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSpots = spots.filter((spot) => {
    if (selectedCategory !== 'all' && spot.category !== selectedCategory) return false;
    if (selectedType !== 'all' && spot.type !== selectedType) return false;
    if (selectedTimeSlot !== 'all' && !spot.timeSlot.includes(selectedTimeSlot) && !spot.timeSlot.includes('tutto_il_giorno')) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = spot.title.toLowerCase().includes(q);
      const matchTown = spot.town.toLowerCase().includes(q);
      const matchDesc = spot.description.toLowerCase().includes(q);
      const matchRec = spot.recommendedVenueOrDish?.toLowerCase().includes(q);
      if (!matchTitle && !matchTown && !matchDesc && !matchRec) return false;
    }
    return true;
  });

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedType('all');
    setSelectedTimeSlot('all');
    setSearchQuery('');
  };

  return (
    <section className="space-y-6">
      {/* Control Panel */}
      <div className="bg-[#F7F3EB] p-6 rounded-3xl border border-[#963E27]/15 card-elevation space-y-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="flex items-center text-xs font-bold text-[#963E27] uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4 mr-1 text-[#D9A05B]" />
              Esplora Attività, Ristoranti & Calette
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-[#1E293B]">
              Tutto nel Raggio di 30 Minuti da Roccadia
            </h2>
          </div>

          {(selectedCategory !== 'all' || selectedType !== 'all' || selectedTimeSlot !== 'all' || searchQuery) && (
            <button
              onClick={resetFilters}
              className="self-start md:self-auto px-3.5 py-1.5 rounded-xl bg-[#963E27]/10 hover:bg-[#963E27]/20 text-[#963E27] text-xs font-bold transition-colors flex items-center"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              Azzera Filtri
            </button>
          )}
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Cerca posti, piatti, borghi (es. Brucoli, gommone, carabina, ricotta, pizza, Pantalica...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#963E27]/20 text-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#963E27]/40 shadow-sm"
          />
        </div>

        {/* Filters Group */}
        <div className="space-y-3 pt-2 text-xs">
          
          {/* Distance Filter */}
          <div>
            <span className="block font-bold text-slate-700 mb-1.5">Raggio di Distanza:</span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'Tutti i Posti' },
                { id: 'in_tenuta', label: 'In Tenuta (0 km)' },
                { id: 'entro_15_min', label: 'Entro 15 min (< 12 km)' },
                { id: 'entro_30_min', label: 'Entro 30 min (Brucoli, Agnone, Sortino)' }
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id as any)}
                  className={`px-3 py-2 rounded-xl font-bold transition-all ${
                    selectedCategory === c.id
                      ? 'bg-[#963E27] text-white shadow-md'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Type & Time Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            
            {/* Category / Type */}
            <div>
              <span className="block font-bold text-slate-700 mb-1.5">Tipologia di Attività:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Tutte' },
                  { id: 'tenuta_sport', label: 'Tenuta & Sport' },
                  { id: 'mare_calette', label: 'Mare & Calette' },
                  { id: 'ristoranti_aperitivi', label: 'Ristoranti & Aperitivi' },
                  { id: 'cultura_natura', label: 'Cultura & Natura' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedType(t.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold transition-all ${
                      selectedType === t.id
                        ? 'bg-[#4A5D4E] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot */}
            <div>
              <span className="block font-bold text-slate-700 mb-1.5">Momento della Giornata:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Qualsiasi Orario' },
                  { id: 'giorno', label: 'Giorno & Sole' },
                  { id: 'tramonto', label: 'Tramonto & Aperitivo' },
                  { id: 'sera', label: 'Cena & Serata' }
                ].map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedTimeSlot(slot.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold transition-all ${
                      selectedTimeSlot === slot.id
                        ? 'bg-[#D9A05B] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Grid Results */}
      <div>
        <div className="flex justify-between items-center mb-4 px-2">
          <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Trovati <span className="text-[#963E27] font-extrabold">{filteredSpots.length}</span> posti
          </p>

          {completedIds.length > 0 && (
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              {completedIds.length} salvati nei tuoi preferiti
            </span>
          )}
        </div>

        {filteredSpots.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-3">
            <Filter className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-serif font-bold text-lg text-slate-700">Nessun posto trovato con questi filtri</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Prova ad allargare i filtri di distanza o di orario per scoprire tutte le mete disponibili.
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
            {filteredSpots.map((spot) => (
              <SpotCard
                key={spot.id}
                spot={spot}
                isCompleted={completedIds.includes(spot.id)}
                onToggleCompleted={onToggleCompleted}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

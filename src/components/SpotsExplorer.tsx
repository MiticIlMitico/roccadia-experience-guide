import React, { useState } from 'react';
import { Search, RefreshCw, Compass } from 'lucide-react';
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
    <section className="space-y-10 animate-fade-in">
      
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-3 px-1">
        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#963E27] uppercase">
          Directory • Attività & Luoghi
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#2D2A26] font-normal leading-tight">
          Tutti i Posti entro 30 Minuti
        </h2>
        <p className="text-sm sm:text-base text-[#736E65] font-light leading-relaxed">
          Dalla tenuta alle scogliere di Brucoli, dalle colline di Lentini alle acque dell'Anapo a Pantalica.
        </p>
      </div>

      {/* Editorial Filter Controls */}
      <div className="p-6 sm:p-8 rounded-[2rem] bg-[#F5F2EB] border border-[#2D2A26]/10 space-y-5">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#736E65] absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Cerca per nome, borgo, o attività (es. Brucoli, carabina, cavalli, pasta, Pantalica...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#2D2A26]/10 text-xs sm:text-sm text-[#2D2A26] placeholder-[#736E65]/70 focus:outline-none focus:ring-1 focus:ring-[#963E27]"
          />
        </div>

        {/* Filter Pills Groups */}
        <div className="space-y-4 pt-1 text-xs">
          
          {/* Distance */}
          <div>
            <span className="text-[10px] font-semibold tracking-wider text-[#736E65] uppercase block mb-2">
              Distanza da Roccadia
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Tutti i Posti' },
                { id: 'in_tenuta', label: 'In Tenuta (0 km)' },
                { id: 'entro_15_min', label: 'Entro 15 min (< 12 km)' },
                { id: 'entro_30_min', label: 'Entro 30 min (Brucoli, Agnone, Sortino)' }
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id as any)}
                  className={`px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                    selectedCategory === c.id
                      ? 'bg-[#2D2A26] text-white'
                      : 'bg-white text-[#524D45] border border-[#2D2A26]/10 hover:bg-[#FAF8F5]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Types & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <span className="text-[10px] font-semibold tracking-wider text-[#736E65] uppercase block mb-2">
                Tipologia
              </span>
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
                    className={`px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                      selectedType === t.id
                        ? 'bg-[#963E27] text-white'
                        : 'bg-white text-[#524D45] border border-[#2D2A26]/10 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-semibold tracking-wider text-[#736E65] uppercase block mb-2">
                Momento della Giornata
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Qualsiasi' },
                  { id: 'giorno', label: 'Giorno' },
                  { id: 'tramonto', label: 'Tramonto' },
                  { id: 'sera', label: 'Sera' }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedTimeSlot(s.id as any)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                      selectedTimeSlot === s.id
                        ? 'bg-[#C98A4B] text-white'
                        : 'bg-white text-[#524D45] border border-[#2D2A26]/10 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Grid of Results */}
      <div>
        <div className="flex justify-between items-center mb-6 px-1 text-xs text-[#736E65]">
          <span>Mostrando <strong>{filteredSpots.length}</strong> luoghi</span>
          {(selectedCategory !== 'all' || selectedType !== 'all' || selectedTimeSlot !== 'all' || searchQuery) && (
            <button
              onClick={resetFilters}
              className="text-[#963E27] hover:underline flex items-center cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 mr-1" />
              Azzera filtri
            </button>
          )}
        </div>

        {filteredSpots.length === 0 ? (
          <div className="text-center py-16 bg-[#F5F2EB] rounded-[2rem] border border-[#2D2A26]/10 p-8 space-y-3">
            <Compass className="w-8 h-8 mx-auto text-[#736E65]/50" />
            <h3 className="font-editorial text-2xl text-[#2D2A26]">Nessun posto trovato</h3>
            <p className="text-xs text-[#736E65] max-w-sm mx-auto font-light">
              Prova ad azzerare i filtri per visualizzare tutte le destinazioni.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2 bg-[#2D2A26] text-white text-xs font-medium rounded-full cursor-pointer"
            >
              Mostra tutto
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

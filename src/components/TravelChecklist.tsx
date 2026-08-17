import React from 'react';
import { CheckSquare, Trophy, Sparkles, MapPin, Trash2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Experience } from '../types';

interface TravelChecklistProps {
  experiences: Experience[];
  completedIds: string[];
  onToggleCompleted: (id: string) => void;
  onClearAll: () => void;
  onGoExplore: () => void;
}

export const TravelChecklist: React.FC<TravelChecklistProps> = ({
  experiences,
  completedIds,
  onToggleCompleted,
  onClearAll,
  onGoExplore
}) => {
  const completedExperiences = experiences.filter((e) => completedIds.includes(e.id));
  const progressPercent = Math.round((completedIds.length / experiences.length) * 100);

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#963E27] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="relative max-w-3xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
              <CheckSquare className="w-3.5 h-3.5 mr-1.5" />
              Checklist del Viaggiatore
            </span>

            {completedIds.length > 0 && (
              <button
                onClick={triggerCelebration}
                className="px-3 py-1 rounded-full bg-[#D9A05B] text-white text-xs font-bold hover:scale-105 transition-transform flex items-center shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                Festeggia! 🎉
              </button>
            )}
          </div>

          <h2 className="font-serif font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FDFBF7]">
            Il Tuo Diario di Bordo Roccadia
          </h2>

          <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
            Spunta le attività completate durante i 3 giorni per tenere traccia delle tue avventure tra la tenuta, Brucoli, Pantalica, Ortigia e l'Etna!
          </p>

          {/* Progress Bar */}
          <div className="pt-2">
            <div className="flex justify-between items-center text-xs text-white font-bold mb-1.5">
              <span>Avanzamento Esperienze</span>
              <span>{completedIds.length} di {experiences.length} ({progressPercent}%)</span>
            </div>
            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D9A05B] transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Completed Items Section */}
      {completedExperiences.length === 0 ? (
        <div className="bg-[#F7F3EB] p-8 md:p-12 rounded-3xl border border-[#963E27]/15 text-center space-y-4">
          <Trophy className="w-12 h-12 text-[#D9A05B] mx-auto opacity-70" />
          <h3 className="font-serif font-bold text-xl text-[#1E293B]">
            La tua checklist è ancora vuota!
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Sfoglia la sezione "Cosa fare ora" o l'Itinerario di 3 Giorni e clicca sull'icona della spunta in alto a destra per salvare le esperienze che desideri fare o che hai completato.
          </p>
          <button
            onClick={onGoExplore}
            className="px-6 py-3 rounded-xl bg-[#963E27] text-white font-bold text-xs hover:bg-[#732E1C] transition-colors shadow-md inline-flex items-center space-x-2"
          >
            <span>Esplora le Attività</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="font-serif font-bold text-xl text-[#1E293B]">
              Le Tue Attività Selezionate ({completedExperiences.length})
            </h3>

            <button
              onClick={onClearAll}
              className="text-xs font-semibold text-rose-600 hover:underline flex items-center"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1" />
              Svuota Lista
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {completedExperiences.map((exp) => (
              <div 
                key={exp.id}
                className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-sm flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={exp.photoUrl}
                    alt={exp.title}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-sm text-slate-900 leading-snug">
                      {exp.title}
                    </h4>
                    <span className="text-[11px] text-[#4A5D4E] font-medium flex items-center mt-0.5">
                      <MapPin className="w-3 h-3 mr-1 text-[#963E27]" />
                      {exp.locationName}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onToggleCompleted(exp.id)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-rose-100 hover:text-rose-800 transition-colors"
                  title="Rimuovi dalla lista"
                >
                  Fatto ✓
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

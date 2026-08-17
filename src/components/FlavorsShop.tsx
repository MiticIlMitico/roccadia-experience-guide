import React from 'react';
import { FLAVORS, TENUTA_INFO } from '../data/roccadiaData';
import { ShoppingBag, Utensils, Droplet, Sun, Wheat, Wine, Award, Check } from 'lucide-react';

export const FlavorsShop: React.FC = () => {

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplet': return <Droplet className="w-6 h-6 text-emerald-600" />;
      case 'Sun': return <Sun className="w-6 h-6 text-amber-500" />;
      case 'Wheat': return <Wheat className="w-6 h-6 text-[#D9A05B]" />;
      case 'Wine': return <Wine className="w-6 h-6 text-[#963E27]" />;
      default: return <Utensils className="w-6 h-6 text-slate-700" />;
    }
  };

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#4A5D4E] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay"
          style={{ backgroundImage: `url('/photos/roccadia_5.jpg')` }}
        />
        <div className="relative max-w-3xl space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-emerald-100 text-xs font-bold uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5 mr-1.5" />
            Dal Campo Alla Tavola
          </span>
          <h2 className="font-serif font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FDFBF7]">
            Sapori Autentici & Bottega Bio Roccadia
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            Scopri i prodotti simbolo della nostra tenuta di 14 ettari: l'Olio Extravergine d'Oliva spremuto a freddo, il Miele biologico di Zagara d'Arancia, la farina di grani antichi e le ricette della tradizione siciliana.
          </p>
        </div>
      </div>

      {/* Ristorante Highlights Card */}
      <div className="bg-[#F7F3EB] p-6 rounded-3xl border border-[#963E27]/15 card-elevation flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#963E27]/10 text-[#963E27] text-xs font-bold">
            Ristorante da {TENUTA_INFO.restaurantCapacity} Coperti
          </span>
          <h3 className="font-serif font-bold text-xl text-[#1E293B]">
            Cucina Tradizionale Biologica a Chilometro Zero
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            Il ristorante agrituristico è il cuore pulsante della tenuta. I nostri chef rielaborano ogni giorno le ricette della Sicilia sud-orientale utilizzando ortaggi di stagione, carni dei nostri allevamenti e l'Olio EVO aziendale.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold text-[#4A5D4E]">
            <span className="flex items-center">
              <Check className="w-4 h-4 text-emerald-600 mr-1" />
              Menù stagionali di stagione
            </span>
            <span className="flex items-center">
              <Check className="w-4 h-4 text-emerald-600 mr-1" />
              Opzioni vegetariane e per intolleranze
            </span>
          </div>
        </div>

        <div className="w-full md:w-64 h-44 rounded-2xl overflow-hidden shadow-md shrink-0 bg-slate-200">
          <img
            src="/photos/roccadia_5.jpg"
            alt="Ristorante Roccadia"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Flavors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FLAVORS.map((prod) => (
          <div 
            key={prod.id}
            className="bg-white p-6 rounded-2xl border border-[#963E27]/10 card-elevation flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#F7F3EB] flex items-center justify-center border border-[#963E27]/10">
                  {getIcon(prod.iconName)}
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#D9A05B]/15 text-[#963E27]">
                  {prod.category}
                </span>
              </div>

              <div>
                <h4 className="font-serif font-bold text-lg text-[#1E293B] mb-1">
                  {prod.name}
                </h4>
                <span className="text-xs text-[#4A5D4E] font-semibold block mb-2">
                  Origine: {prod.origin}
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {prod.description}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Disponibile in Bottega</span>
              <span className="text-[#963E27] font-bold">Chiedi in Reception</span>
            </div>
          </div>
        ))}
      </div>

      {/* Shop Info Footer */}
      <div className="p-6 rounded-3xl bg-[#1E293B] text-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-[#D9A05B] text-[#1E293B] flex items-center justify-center font-bold text-xl shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg">Vuoi portare a casa le nostre confezioni bio?</h4>
            <p className="text-xs text-slate-300">
              Presso la bottega della tenuta puoi preparare scatole regalo imballate con Olio EVO, miele e conserve per il viaggio.
            </p>
          </div>
        </div>

        <a
          href={`tel:${TENUTA_INFO.phone}`}
          className="w-full md:w-auto px-5 py-3 rounded-xl bg-[#963E27] hover:bg-[#732E1C] text-white font-bold text-xs text-center transition-colors shadow-md"
        >
          Prenota Prodotti in Reception
        </a>
      </div>
    </section>
  );
};

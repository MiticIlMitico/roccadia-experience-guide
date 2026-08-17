import React from 'react';
import { MapPin, Phone, Mail, Globe, ExternalLink, ShieldCheck } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E293B] text-[#FDFBF7] pt-12 pb-24 md:pb-12 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#963E27] to-[#732E1C] flex items-center justify-center text-white font-serif font-bold text-xl shadow-md">
              R
            </div>
            <div>
              <span className="block font-serif font-bold text-xl text-[#FDFBF7] leading-tight">
                Tenuta di Roccadia
              </span>
              <span className="block text-[11px] font-semibold text-[#D9A05B] tracking-wider uppercase">
                Agriturismo • Carlentini (SR)
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {TENUTA_INFO.history} {TENUTA_INFO.extension}. Un soggiorno autentico tra relax rurale, sport all'aria aperta e borghi marinari.
          </p>

          <div className="flex items-center text-xs text-amber-300 space-x-1">
            <ShieldCheck className="w-4 h-4 text-[#D9A05B]" />
            <span>Sito Ufficiale Tenuta: </span>
            <a 
              href={TENUTA_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white flex items-center ml-1"
            >
              roccadia.com <ExternalLink className="w-3 h-3 ml-0.5" />
            </a>
          </div>
        </div>

        {/* Quick Contacts */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-lg text-[#D9A05B]">
            Contatti & Assistenza Ospiti
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li className="flex items-center">
              <Phone className="w-4 h-4 mr-2.5 text-[#963E27]" />
              <a href={`tel:${TENUTA_INFO.phone}`} className="hover:underline font-semibold text-white">
                {TENUTA_INFO.phone} (Reception)
              </a>
            </li>
            <li className="flex items-start">
              <MapPin className="w-4 h-4 mr-2.5 text-[#963E27] shrink-0 mt-0.5" />
              <span>{TENUTA_INFO.fullAddress}</span>
            </li>
            <li className="flex items-center">
              <Globe className="w-4 h-4 mr-2.5 text-[#963E27]" />
              <span>Coordinate GPS: {TENUTA_INFO.coordinates}</span>
            </li>
          </ul>
        </div>

        {/* Strategic Distances summary */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-lg text-[#D9A05B]">
            Tutto a Meno di 30 Minuti
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Lentini / Pasticceria & Dolci</span>
              <strong className="text-white">12 min (8 km)</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Agnone Bagni (Spiaggia & Vista Etna)</span>
              <strong className="text-white">18 min (16 km)</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Brucoli (Fiordo, Gommone & Pesce)</span>
              <strong className="text-white">22 min (20 km)</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Sortino (Pizzoli & Valle Anapo)</span>
              <strong className="text-white">30 min (28 km)</strong>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
        <p>© 2026 Tenuta di Roccadia Guest Experience Guide.</p>
        <p className="mt-2 sm:mt-0">Creato per vivere al meglio i 3 giorni a Carlentini e dintorni.</p>
      </div>
    </footer>
  );
};

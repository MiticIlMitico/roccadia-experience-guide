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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#963E27] to-[#732E1C] flex items-center justify-center text-white font-serif font-bold text-xl shadow-md">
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
            {TENUTA_INFO.history} {TENUTA_INFO.extension}. Un'esperienza autentica di relax rurale, alta ristorazione e scoperta della Sicilia orientale.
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
            <li className="flex items-center">
              <Mail className="w-4 h-4 mr-2.5 text-[#963E27]" />
              <a href={`mailto:${TENUTA_INFO.email}`} className="hover:underline">
                {TENUTA_INFO.email}
              </a>
            </li>
            <li className="flex items-start">
              <MapPin className="w-4 h-4 mr-2.5 text-[#963E27] shrink-0 mt-0.5" />
              <span>Contrada Roccadia, 96013 Carlentini (SR), Sicilia, Italia</span>
            </li>
            <li className="flex items-center">
              <Globe className="w-4 h-4 mr-2.5 text-[#963E27]" />
              <span>Coordinate GPS: 37.2831 N, 15.0142 E</span>
            </li>
          </ul>
        </div>

        {/* Strategic Distances summary */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-lg text-[#D9A05B]">
            Tempi di Spostamento
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Brucoli (Fiordo & Mare)</span>
              <strong className="text-white">25 min (20 km)</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Pantalica (Necropoli UNESCO)</span>
              <strong className="text-white">40 min (30 km)</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Siracusa / Ortigia</span>
              <strong className="text-white">35 min (35 km)</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Etna Sud (Nicolosi / Quad)</span>
              <strong className="text-white">50 min (50 km)</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1">
              <span>Lentini & Museo Archeologico</span>
              <strong className="text-white">15 min (10 km)</strong>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
        <p>© 2026 Tenuta di Roccadia Guest Experience App. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Progettato per una permanenza memorabile a Carlentini.</p>
      </div>
    </footer>
  );
};

import React from 'react';
import { Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import { TENUTA_INFO } from '../data/roccadiaData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F2EB] text-[#2D2A26] pt-14 pb-28 md:pb-14 mt-20 border-t border-[#2D2A26]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#963E27] text-white flex items-center justify-center font-editorial text-2xl shadow-sm">
              R
            </div>
            <div>
              <span className="block font-editorial text-2xl text-[#2D2A26] leading-tight">
                Tenuta di Roccadia
              </span>
              <span className="block text-[10px] tracking-[0.2em] font-medium text-[#736E65] uppercase">
                Carlentini (SR) • Sicilia
              </span>
            </div>
          </div>

          <p className="text-xs text-[#736E65] font-light leading-relaxed">
            {TENUTA_INFO.history} {TENUTA_INFO.extension}. Un'oasi di decompressione, sport e scoperta della costa siracusana.
          </p>

          <div className="pt-1">
            <a 
              href={TENUTA_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#963E27] hover:underline inline-flex items-center"
            >
              <span>Visita sito ufficiale roccadia.com</span>
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>

        {/* Quick Contacts */}
        <div className="space-y-3">
          <span className="text-[10px] font-semibold tracking-widest text-[#736E65] uppercase block">
            Assistenza Ospiti
          </span>
          <ul className="space-y-2.5 text-xs text-[#524D45] font-light">
            <li className="flex items-center">
              <Phone className="w-3.5 h-3.5 mr-2 text-[#963E27]" />
              <a href={`tel:${TENUTA_INFO.phone}`} className="hover:text-[#963E27] font-medium text-[#2D2A26]">
                {TENUTA_INFO.phone} (Reception)
              </a>
            </li>
            <li className="flex items-start">
              <MapPin className="w-3.5 h-3.5 mr-2 text-[#963E27] shrink-0 mt-0.5" />
              <span>{TENUTA_INFO.fullAddress}</span>
            </li>
            <li className="flex items-center">
              <Globe className="w-3.5 h-3.5 mr-2 text-[#963E27]" />
              <span>GPS: {TENUTA_INFO.coordinates}</span>
            </li>
          </ul>
        </div>

        {/* Distances */}
        <div className="space-y-3">
          <span className="text-[10px] font-semibold tracking-widest text-[#736E65] uppercase block">
            Raggio di Percorrenza
          </span>
          <ul className="space-y-2 text-xs text-[#524D45] font-light">
            <li className="flex justify-between border-b border-[#2D2A26]/5 pb-1">
              <span>Lentini (Granita & Dolci)</span>
              <strong className="text-[#2D2A26] font-medium">12 min (8 km)</strong>
            </li>
            <li className="flex justify-between border-b border-[#2D2A26]/5 pb-1">
              <span>Agnone Bagni (Spiaggia dorata)</span>
              <strong className="text-[#2D2A26] font-medium">18 min (16 km)</strong>
            </li>
            <li className="flex justify-between border-b border-[#2D2A26]/5 pb-1">
              <span>Brucoli (Fiordo, Gommone & Pesce)</span>
              <strong className="text-[#2D2A26] font-medium">22 min (20 km)</strong>
            </li>
            <li className="flex justify-between border-b border-[#2D2A26]/5 pb-1">
              <span>Pantalica & Sortino (Canyon & Pizzoli)</span>
              <strong className="text-[#2D2A26] font-medium">30 min (28 km)</strong>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-10 pt-6 border-t border-[#2D2A26]/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#736E65] font-light">
        <p>© 2026 Tenuta di Roccadia — Guest Experience Guide.</p>
        <p className="mt-1 sm:mt-0">Progettato con stile editoriale per il soggiorno a Carlentini.</p>
      </div>
    </footer>
  );
};

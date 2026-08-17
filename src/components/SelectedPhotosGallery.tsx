import React, { useState } from 'react';
import { Camera, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SELECTED_PHOTOS } from '../data/roccadiaData';

export const SelectedPhotosGallery: React.FC = () => {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActivePhotoIdx(index);
  };

  const closeLightbox = () => {
    setActivePhotoIdx(null);
  };

  const nextPhoto = () => {
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((activePhotoIdx + 1) % SELECTED_PHOTOS.length);
    }
  };

  const prevPhoto = () => {
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((activePhotoIdx - 1 + SELECTED_PHOTOS.length) % SELECTED_PHOTOS.length);
    }
  };

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#963E27] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="relative max-w-3xl space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5 mr-1.5" />
            Galleria Autentica
          </span>
          <h2 className="font-serif font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FDFBF7]">
            Scorci Reali della Tenuta di Roccadia
          </h2>
          <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
            Foto autentiche scattate direttamente sul posto: gli spazi aperti, i sentieri tra gli agrumi e le atmosfere dell'agriturismo a Carlentini.
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SELECTED_PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            onClick={() => openLightbox(index)}
            className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md bg-slate-900 border border-[#963E27]/15 hover:border-[#963E27]/50 transition-all duration-300"
          >
            <img
              src={photo.url}
              alt={photo.caption}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

            {/* Tag Badge */}
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-amber-300 border border-white/10">
                {photo.tag}
              </span>
            </div>

            {/* Caption */}
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <p className="text-xs font-medium leading-snug line-clamp-2">
                {photo.caption}
              </p>
              <span className="text-[10px] text-amber-200 mt-1 inline-flex items-center group-hover:underline">
                <Eye className="w-3 h-3 mr-1" />
                Ingrandisci foto
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhotoIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center">
            <img
              src={SELECTED_PHOTOS[activePhotoIdx].url}
              alt={SELECTED_PHOTOS[activePhotoIdx].caption}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-3 text-center text-white">
              <span className="px-3 py-1 rounded-full bg-[#963E27] text-xs font-bold mr-2">
                {SELECTED_PHOTOS[activePhotoIdx].tag}
              </span>
              <span className="text-sm font-medium text-slate-200">
                {SELECTED_PHOTOS[activePhotoIdx].caption}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

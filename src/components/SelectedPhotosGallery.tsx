import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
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
    <section className="space-y-10 animate-fade-in">
      
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-3 px-1">
        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#963E27] uppercase">
          Visual Journal • Tenuta di Roccadia
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#2D2A26] font-normal leading-tight">
          Galleria Fotografica
        </h2>
        <p className="text-sm sm:text-base text-[#736E65] font-light leading-relaxed">
          Scatti autentici che raccontano l'architettura monastica, la quiete degli agrumeti e la luce sulle colline di Carlentini.
        </p>
      </div>

      {/* Editorial Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SELECTED_PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            onClick={() => openLightbox(index)}
            className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden cursor-pointer shadow-sm bg-[#EAE4D9] border border-[#2D2A26]/10"
          >
            <img
              src={photo.url}
              alt={photo.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

            {/* Tag Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-medium tracking-wider text-white border border-white/20 uppercase">
                {photo.tag}
              </span>
            </div>

            {/* Caption */}
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <p className="text-xs font-light leading-snug line-clamp-2 text-[#FAF8F5]">
                {photo.caption}
              </p>
              <span className="text-[10px] text-amber-200 inline-flex items-center group-hover:underline">
                <Eye className="w-3 h-3 mr-1" />
                Ingrandisci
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
            className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center">
            <img
              src={SELECTED_PHOTOS[activePhotoIdx].url}
              alt={SELECTED_PHOTOS[activePhotoIdx].caption}
              className="max-h-[75vh] w-auto max-w-full rounded-[1.5rem] object-contain shadow-2xl"
            />
            <div className="mt-3 text-center text-white">
              <span className="px-3 py-1 rounded-full bg-[#963E27] text-[10px] font-medium tracking-wider uppercase mr-2">
                {SELECTED_PHOTOS[activePhotoIdx].tag}
              </span>
              <span className="text-sm font-light text-slate-200">
                {SELECTED_PHOTOS[activePhotoIdx].caption}
              </span>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

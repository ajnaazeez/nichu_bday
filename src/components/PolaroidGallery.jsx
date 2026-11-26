import React, { useState } from 'react';
import { Camera, Heart, Sparkles, Filter } from 'lucide-react';
import { PHOTOS } from '../data/photos';

export default function PolaroidGallery({ onPhotoClick }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredPhotos = PHOTOS.filter((p) => {
    if (activeFilter === 'featured') return p.featured;
    if (activeFilter === 'wedding') return p.isWedding;
    return true;
  });

  return (
    <section id="gallery" className="py-16 md:py-24 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blush-100 text-blush-700 text-xs font-sans font-semibold tracking-wider uppercase mb-3">
          <Camera className="w-3.5 h-3.5" />
          <span>Moments We Keep</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-romantic-ink font-semibold mb-2">
          7 Years of Us…
        </h2>
        <p className="font-hand text-xl sm:text-2xl text-romantic-gold">
          From little moments to a lifetime of memories.
        </p>

        {/* Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mt-6">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-sans transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-romantic-rose text-white shadow-sm'
                : 'bg-white/80 text-romantic-ink/70 hover:bg-blush-100'
            }`}
          >
            All Memories ({PHOTOS.length})
          </button>
          <button
            onClick={() => setActiveFilter('featured')}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-sans transition-all cursor-pointer ${
              activeFilter === 'featured'
                ? 'bg-romantic-rose text-white shadow-sm'
                : 'bg-white/80 text-romantic-ink/70 hover:bg-blush-100'
            }`}
          >
            Special Highlights ✨
          </button>
          <button
            onClick={() => setActiveFilter('wedding')}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-sans transition-all cursor-pointer ${
              activeFilter === 'wedding'
                ? 'bg-romantic-rose text-white shadow-sm'
                : 'bg-white/80 text-romantic-ink/70 hover:bg-blush-100'
            }`}
          >
            Wedding Day 💍
          </button>
        </div>
      </div>

      {/* Scrapbook Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 pt-4">
        {filteredPhotos.map((photo, index) => {
          const rotationClass =
            photo.rotation === -3
              ? '-rotate-2'
              : photo.rotation === 2
              ? 'rotate-2'
              : photo.rotation === 3
              ? 'rotate-3'
              : photo.rotation === -2
              ? '-rotate-1'
              : 'rotate-1';

          return (
            <div
              key={photo.id}
              onClick={() => onPhotoClick(photo.id - 1)}
              className={`group relative cursor-pointer transition-all duration-300 hover:scale-105 hover:z-30 ${rotationClass} hover:rotate-0`}
            >
              {/* Tape on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#f8ece0]/85 border border-stone-200/50 shadow-xs rotate-[-1deg] z-10" />

              {/* Polaroid Frame */}
              <div className="bg-white p-3 pb-6 rounded-md shadow-md group-hover:shadow-2xl transition-shadow border border-stone-100/90 flex flex-col">
                <div className="overflow-hidden rounded-sm aspect-[3/4] bg-stone-100 relative">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {photo.isWedding && (
                    <div className="absolute top-2 right-2 bg-romantic-rose/90 backdrop-blur-xs text-white text-[10px] font-sans font-bold px-2 py-0.5 rounded-full shadow">
                      Forever Began 💍
                    </div>
                  )}
                </div>

                <div className="mt-3 text-center px-1">
                  <h3 className="font-hand text-lg text-romantic-ink leading-tight font-medium">
                    {photo.caption}
                  </h3>
                  {photo.subtitle && (
                    <p className="font-serif italic text-xs text-romantic-gold/90 mt-1 line-clamp-1">
                      {photo.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Heart pin icon on corner */}
              <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-blush-50 text-romantic-rose border border-blush-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Heart className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function HeroReferenceSection({ onPhotoClick }) {
  // 5 showcase Polaroid photos matching the reference layout
  const showcase = [
    {
      id: 20,
      src: 'photos/memory-20.jpg',
      caption: 'Bright Days',
      tilt: '-rotate-[10deg]',
      translate: 'translate-y-4 md:translate-y-6',
      zIndex: 'z-10',
    },
    {
      id: 21,
      src: 'photos/memory-21.jpg',
      caption: 'Quiet Rivers',
      tilt: '-rotate-[4deg]',
      translate: '-translate-y-2 md:-translate-y-4',
      zIndex: 'z-20',
    },
    {
      id: 26,
      src: 'photos/memory-26.jpg',
      caption: 'Our Forever Day',
      tilt: 'rotate-[0deg]',
      translate: '-translate-y-6 md:-translate-y-10 scale-105',
      zIndex: 'z-30',
      badge: 'Wedding Day 💍',
    },
    {
      id: 23,
      src: 'photos/memory-23.jpg',
      caption: 'Growing in Love',
      tilt: 'rotate-[5deg]',
      translate: '-translate-y-1 md:-translate-y-2',
      zIndex: 'z-20',
    },
    {
      id: 25,
      src: 'photos/memory-25.jpg',
      caption: 'Held Close',
      tilt: 'rotate-[12deg]',
      translate: 'translate-y-4 md:translate-y-6',
      zIndex: 'z-10',
    },
  ];

  return (
    <section className="relative pt-10 pb-6 px-4 overflow-hidden">
      {/* Delicate floating butterflies */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <span className="absolute top-12 left-[12%] text-2xl md:text-3xl text-white/90 drop-shadow animate-float">
          🦋
        </span>
        <span
          className="absolute top-8 right-[15%] text-xl md:text-2xl text-white/90 drop-shadow animate-float"
          style={{ animationDelay: '2s' }}
        >
          🦋
        </span>
        <span
          className="absolute top-1/2 left-[5%] text-lg md:text-xl text-white/80 drop-shadow animate-float"
          style={{ animationDelay: '1s' }}
        >
          🦋
        </span>
        <span
          className="absolute top-1/2 right-[8%] text-lg md:text-xl text-white/80 drop-shadow animate-float"
          style={{ animationDelay: '3s' }}
        >
          🦋
        </span>
      </div>

      {/* Top scrapbook polaroid fan (like reference image) */}
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-center flex-wrap sm:flex-nowrap gap-3 sm:gap-4 md:gap-6 py-6 md:py-10">
          {showcase.map((p, idx) => (
            <div
              key={p.id}
              onClick={() => onPhotoClick(p.id - 1)}
              className={`relative cursor-pointer group transition-all duration-300 hover:scale-110 hover:z-40 ${p.tilt} ${p.translate} ${p.zIndex}`}
              style={{ width: 'clamp(140px, 22vw, 210px)' }}
            >
              {/* Tape or pin on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#f8ede0]/90 backdrop-blur-sm border border-stone-200/50 shadow-xs rotate-[-2deg] z-10" />

              {/* Polaroid Frame */}
              <div className="bg-white p-2.5 pb-7 sm:p-3 sm:pb-8 rounded-sm shadow-md group-hover:shadow-xl transition-shadow border border-stone-100">
                <div className="overflow-hidden rounded-[2px] aspect-[4/5] bg-stone-100">
                  <img
                    src={p.src}
                    alt={p.caption}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                </div>
                <div className="mt-2 text-center">
                  <span className="font-hand text-sm sm:text-base text-romantic-ink font-medium">
                    {p.caption}
                  </span>
                </div>
              </div>

              {p.badge && (
                <div className="absolute -bottom-2 right-2 bg-romantic-rose text-white text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full shadow-sm">
                  {p.badge}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Romantic watercolor flora illustration divider */}
        <div className="relative w-full max-w-2xl mx-auto my-2 text-center select-none pointer-events-none">
          <div className="flex items-center justify-center gap-3 text-blush-400">
            <span className="text-xl">🌿</span>
            <span className="text-2xl">🌸</span>
            <span className="text-sm font-hand text-blush-600 tracking-widest px-2">
              • 7 YEARS DOWN, FOREVER TO GO •
            </span>
            <span className="text-2xl">🌷</span>
            <span className="text-xl">🌿</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Heart, Sparkles, Gift, RotateCcw } from 'lucide-react';

export default function BirthdayCard({ onReplay, onPhotoClick }) {
  return (
    <section id="birthday-card" className="py-16 md:py-24 px-4 bg-gradient-to-b from-transparent via-[#faedf0]/50 to-[#fdf4f5] relative">
      <div className="max-w-2xl mx-auto">
        {/* Main Scrapbook Letter Card */}
        <div className="relative rounded-3xl bg-[#fffefc] p-8 sm:p-12 shadow-2xl border border-blush-200/90 text-center">
          {/* Top Tape Accent */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#f7eedf]/90 border border-stone-200/60 shadow-xs rotate-[-1deg]" />

          {/* Stamp / Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-blush-100 text-blush-700 text-xs font-sans font-bold tracking-widest uppercase mb-6">
            <Gift className="w-3.5 h-3.5" />
            <span>A Love Letter For My Husband</span>
          </div>

          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-romantic-rose mb-4 leading-tight">
            Happy Birthday, Nichu! ❤️
          </h2>

          <p className="font-serif italic text-xl sm:text-2xl text-romantic-ink/90 font-medium mb-6">
            "To my favourite person, my best friend, my partner and my forever."
          </p>

          <div className="space-y-4 font-serif text-base sm:text-lg text-romantic-ink/80 leading-relaxed max-w-lg mx-auto py-4 border-y border-blush-100">
            <p>
              7 years behind us, countless dreams ahead of us, and a lifetime to create more memories.
            </p>
            <p className="font-hand text-xl sm:text-2xl text-blush-700">
              Here's to growing old together, laughing together and choosing each other every single day.
            </p>
            <p className="text-sm font-sans text-romantic-gold uppercase tracking-wider font-semibold">
              Forever yours. ❤️
            </p>
          </div>

          {/* Our Little Miracle Section */}
          <div className="my-8 p-6 rounded-2xl bg-gradient-to-r from-blush-50 via-cream-100 to-blush-50 border border-blush-200/70 shadow-inner">
            <div className="text-2xl mb-1">👣 ✨ 👶</div>
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-romantic-rose">
              Our Little Miracle
            </h4>
            <p className="font-serif italic text-sm sm:text-base text-romantic-ink/85 mt-2 max-w-md mx-auto leading-relaxed">
              "From two hearts that found each other, to three hearts sharing one beautiful story. Our greatest adventure is yet to come."
            </p>
          </div>

          {/* Arched Wedding Milestone Photo */}
          <div className="my-8 inline-block relative group cursor-pointer" onClick={() => onPhotoClick(25)}>
            <div className="relative overflow-hidden rounded-t-full rounded-b-2xl aspect-[2/3] w-48 sm:w-56 mx-auto shadow-xl border-4 border-white group-hover:scale-105 transition-transform duration-300">
              <img
                src="photos/memory-26.jpg"
                alt="Our Wedding Milestone"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-4">
                <span className="font-hand text-white text-base font-semibold drop-shadow">
                  Forever began here 💍
                </span>
              </div>
            </div>
            <div className="mt-2 text-xs font-sans text-blush-600 font-medium">
              Tap to view full wedding photo ✨
            </div>
          </div>

          {/* Replay Button */}
          <div className="mt-8 pt-4">
            <button
              onClick={onReplay}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-blush-200 text-romantic-ink/80 text-sm font-serif font-semibold shadow-xs hover:bg-blush-50 hover:text-romantic-rose transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay the Surprise ✨</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

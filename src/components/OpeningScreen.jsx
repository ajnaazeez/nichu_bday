import React from 'react';
import { Heart, Sparkles, MailOpen } from 'lucide-react';

export default function OpeningScreen({ onOpen, isGone }) {
  if (isGone) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-1000 ease-out bg-gradient-to-b from-[#fff6f7] via-[#fcebed] to-[#f7dfcf] ${
        isGone ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Decorative ambient elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-blush-300 animate-wiggle opacity-40 text-4xl">🦋</div>
        <div className="absolute bottom-16 right-12 text-blush-300 animate-wiggle opacity-40 text-4xl" style={{ animationDelay: '1s' }}>🦋</div>
        <div className="absolute top-1/4 right-1/6 text-blush-200 text-3xl animate-pulse">✨</div>
        <div className="absolute bottom-1/3 left-1/5 text-blush-200 text-2xl animate-pulse" style={{ animationDelay: '1.5s' }}>💖</div>
      </div>

      <div className="relative z-10 max-w-lg w-full text-center px-6 py-12 rounded-3xl bg-white/70 backdrop-blur-md shadow-2xl border border-white/60">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-blush-100 text-blush-600 shadow-inner animate-pulse-slow">
          <Heart className="w-8 h-8 fill-current" />
        </div>

        <h2 className="font-serif italic text-2xl md:text-3xl text-romantic-ink/80 tracking-wide mb-3">
          Hey, My Favourite Person! ❤️
        </h2>

        <p className="font-script text-4xl md:text-5xl text-blush-700 leading-tight mb-8 drop-shadow-sm">
          Someone has a little surprise for you...
        </p>

        <p className="font-sans text-romantic-ink/70 text-sm md:text-base max-w-sm mx-auto mb-10 leading-relaxed">
          Seven beautiful years together, and I have a very special question to ask you today.
        </p>

        <button
          onClick={onOpen}
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-serif font-semibold text-lg md:text-xl text-white bg-gradient-to-r from-blush-600 via-romantic-rose to-blush-700 shadow-lg shadow-blush-500/30 hover:shadow-xl hover:shadow-blush-500/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <MailOpen className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          <span>Open Your Surprise 💌</span>
          <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
        </button>

        <div className="mt-8 text-xs font-hand text-blush-600 tracking-wider">
          Made with love, just for Hadhila ♡
        </div>
      </div>
    </div>
  );
}

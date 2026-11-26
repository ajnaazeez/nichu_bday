import React from 'react';
import { Volume2, VolumeX, Heart, Sparkles } from 'lucide-react';

export default function Navbar({ isMusicOn, onToggleMusic, onScrollToProposal }) {
  return (
    <header className="sticky top-0 z-40 bg-[#fffcf8]/80 backdrop-blur-md border-b border-blush-200/50 py-3 px-4 sm:px-8 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2 select-none cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="w-8 h-8 rounded-full bg-blush-100 text-romantic-rose flex items-center justify-center text-sm shadow-xs">
            ❤️
          </span>
          <div>
            <h1 className="font-serif font-bold text-base sm:text-lg text-romantic-ink leading-none">
              Happy Birthday My Love
            </h1>
            <p className="font-hand text-xs text-romantic-gold">
              7 Years & Forever To Go ♡
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={onScrollToProposal}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blush-100 text-blush-800 hover:bg-blush-200 text-xs font-serif font-semibold transition-colors cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-current text-romantic-rose" />
            <span>The Proposal</span>
          </button>

          {/* Music Toggle */}
          <button
            onClick={onToggleMusic}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blush-200 text-romantic-ink text-xs font-sans font-medium shadow-xs hover:bg-blush-50 transition-all cursor-pointer"
            aria-label="Toggle music"
          >
            {isMusicOn ? (
              <>
                <Volume2 className="w-4 h-4 text-romantic-rose animate-pulse" />
                <span className="hidden xs:inline">♪ Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-stone-400" />
                <span className="hidden xs:inline">✕ Music Off</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

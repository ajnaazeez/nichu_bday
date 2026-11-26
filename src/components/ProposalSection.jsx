import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Smile, ArrowDown } from 'lucide-react';

const FUNNY_MESSAGES = [
  "Are you sure, Hadhila? 🥺",
  "Think again, my love! 🙈",
  "Wrong answer, try again! 😂",
  "You know there's only one correct answer! ❤️",
  "Come on, choose YES! 🥹",
  "There is literally no escape from my love! 💕",
  "Nice try, but you're stuck with me forever! 🥰",
  "Resistance is futile, Hadhila! Click YES! ❤️"
];

export default function ProposalSection({ onYesAccepted, isAccepted }) {
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [currentFunnyMessage, setCurrentFunnyMessage] = useState("");
  const containerRef = useRef(null);

  const handleNoInteraction = (e) => {
    e.preventDefault();
    const nextCount = noCount + 1;
    setNoCount(nextCount);

    const msgIndex = (nextCount - 1) % FUNNY_MESSAGES.length;
    setCurrentFunnyMessage(FUNNY_MESSAGES[msgIndex]);

    // Calculate a safe bounded random offset that never leaves the card or mobile screen
    const maxOffset = Math.min(window.innerWidth < 640 ? 60 : 120, 100);
    // Alternate directions so it stays playful and accessible
    const angle = (nextCount * 137.5) * (Math.PI / 180);
    const distance = 40 + (nextCount * 8) % maxOffset;

    const newX = Math.cos(angle) * distance;
    const newY = Math.sin(angle) * (distance * 0.7);

    setNoPosition({ x: Math.round(newX), y: Math.round(newY) });
  };

  const handleYesClick = () => {
    // Launch heart confetti burst
    const end = Date.now() + 3.5 * 1000;
    const colors = ['#e11d48', '#f43f5e', '#fb7185', '#fda4af', '#f59e0b', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors: colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    // Extra celebratory center burst
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
    });

    onYesAccepted();
  };

  // Dynamic scale for YES button: starts at 1, grows with each NO attempt up to 1.7
  const yesScale = Math.min(1 + noCount * 0.14, 1.75);

  return (
    <section id="proposal" className="relative py-12 md:py-20 px-4">
      <div
        ref={containerRef}
        className="relative max-w-2xl mx-auto rounded-3xl bg-[#fffaf5]/90 backdrop-blur-md p-6 sm:p-10 text-center shadow-xl border border-blush-200/80 transition-all duration-500"
      >
        {/* Decorative corner ribbons & stamps */}
        <div className="absolute -top-3 -left-3 bg-blush-200/90 text-romantic-ink font-hand text-xs px-3 py-1 rounded-sm shadow-sm rotate-[-6deg]">
          Special Delivery 💌
        </div>
        <div className="absolute -top-3 -right-3 text-2xl select-none rotate-[12deg]">
          🌸
        </div>

        {!isAccepted ? (
          <>
            <div className="inline-block mb-3">
              <span className="font-serif italic text-blush-700 text-lg md:text-xl font-medium tracking-wide">
                7 Years & Forever ♡
              </span>
            </div>

            <h3 className="font-hand text-2xl md:text-3xl text-romantic-ink/80 mb-4">
              Hey, my favourite person!
            </h3>

            <p className="font-serif text-base sm:text-lg text-romantic-ink/85 max-w-lg mx-auto leading-relaxed mb-6">
              We've shared 7 beautiful years, countless memories and so many little moments.
              But I still want every single tomorrow with you.
            </p>

            <div className="my-6 py-4 px-3 sm:px-6 rounded-2xl bg-gradient-to-r from-blush-50 via-white to-blush-50 border border-blush-200/60 shadow-sm">
              <p className="font-sans text-xs uppercase tracking-widest text-blush-600 mb-2 font-semibold">
                After 7 beautiful years together…
              </p>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-romantic-rose leading-snug">
                Will you choose me AGAIN, for all the years ahead? ❤️
              </h2>
              <p className="font-hand text-base sm:text-lg text-romantic-gold mt-2">
                "I already know my answer. It's YOU. Every single time."
              </p>
            </div>

            {/* Funny prompt feedback if NO was clicked */}
            {currentFunnyMessage && (
              <div className="mb-4 text-sm font-hand text-blush-700 bg-blush-100/70 inline-block px-4 py-1.5 rounded-full animate-bounce">
                {currentFunnyMessage}
              </div>
            )}

            {/* Proposal Buttons Area */}
            <div className="relative min-h-[140px] flex items-center justify-center gap-6 sm:gap-10 mt-6 select-none">
              {/* YES Button */}
              <button
                onClick={handleYesClick}
                style={{
                  transform: `scale(${yesScale})`,
                }}
                className="group relative z-20 px-8 py-3.5 rounded-full font-serif font-bold text-lg md:text-xl text-white bg-gradient-to-r from-romantic-rose to-blush-600 shadow-md shadow-blush-500/40 hover:shadow-xl hover:shadow-blush-600/50 hover:brightness-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2"
              >
                <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform" />
                <span>YES ❤️</span>
              </button>

              {/* NO Button (moves playfully on hover / click) */}
              <button
                onClick={handleNoInteraction}
                onMouseEnter={handleNoInteraction}
                style={{
                  transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
                  transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
                className="z-10 px-6 py-3 rounded-full font-serif font-medium text-base text-romantic-ink/70 bg-white/90 border border-romantic-ink/20 shadow-sm hover:shadow hover:bg-blush-50 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>NO</span>
                <span className="text-sm">🙈</span>
              </button>
            </div>

            <div className="mt-8 pt-4 border-t border-blush-100 flex items-center justify-center gap-2 text-xs font-hand text-romantic-ink/60">
              <span>Made with love, just for you ♡</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce text-blush-500" />
            </div>
          </>
        ) : (
          /* Celebratory Accepted Screen */
          <div className="py-4 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-blush-100 text-romantic-rose animate-bounce shadow-inner">
              <Heart className="w-10 h-10 fill-current" />
            </div>

            <h2 className="font-script text-5xl md:text-6xl text-romantic-rose leading-tight mb-2">
              YAYYYYY! ❤️🥹
            </h2>

            <p className="font-serif italic text-2xl md:text-3xl text-romantic-ink font-semibold mb-4">
              7 Years Down, Forever To Go!
            </p>

            <div className="max-w-md mx-auto space-y-3 font-serif text-lg text-romantic-ink/80 leading-relaxed mb-6">
              <p>Thank you for choosing me, again and again.</p>
              <p className="font-hand text-2xl text-romantic-rose">
                "I promise to keep choosing you in every lifetime."
              </p>
              <p className="font-semibold text-blush-700 text-xl pt-2">
                Happy Birthday, My Love! ❤️
              </p>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('birthday-card');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blush-500 text-white font-serif font-medium text-base shadow hover:bg-blush-600 transition-colors"
            >
              <span>Read Your Birthday Letter 💌</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import React, { useEffect, useRef } from 'react';
import { ArrowLeft, X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export default function LightboxModal({
  photo,
  currentIndex,
  totalCount,
  isOpen,
  onClose,
  onPrev,
  onNext,
}) {
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const savedScrollYRef = useRef(0);

  // Lock background scrolling and handle browser history
  useEffect(() => {
    if (!isOpen) return;

    savedScrollYRef.current = window.pageYOffset || document.documentElement.scrollTop || 0;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // Push state for mobile back button support
    try {
      window.history.pushState({ modal: 'lightbox' }, '');
    } catch (e) {}

    const handlePopState = () => {
      onClose();
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.scrollTo(0, savedScrollYRef.current);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen || !photo) return null;

  const handleBackdropClick = (e) => {
    if (e.target.id === 'lightbox-backdrop' || e.target.id === 'lightbox-container') {
      onClose();
    }
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const diffX = e.changedTouches[0].clientX - touchStartXRef.current;
    const diffY = e.changedTouches[0].clientY - touchStartYRef.current;

    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        onPrev(); // Swipe right -> previous
      } else {
        onNext(); // Swipe left -> next
      }
    } else if (diffY > 80 && Math.abs(diffY) > Math.abs(diffX) * 1.5) {
      onClose(); // Swipe down -> close
    }
  };

  return (
    <div
      id="lightbox-backdrop"
      onClick={handleBackdropClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in select-none"
    >
      {/* Top Header Bar */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-60 pointer-events-none">
        {/* Back Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-romantic-ink font-serif font-semibold text-sm sm:text-base shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Back to gallery"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {/* Photo Counter */}
        <div className="pointer-events-auto px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white/90 font-serif text-sm tracking-wider">
          {currentIndex + 1} / {totalCount}
        </div>

        {/* Close (X) Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 hover:bg-white text-romantic-ink flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Close photo view"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-60 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Previous photo"
      >
        <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-60 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Next photo"
      >
        <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
      </button>

      {/* Image and Caption Container */}
      <div
        id="lightbox-container"
        className="relative max-w-4xl max-h-[82vh] flex flex-col items-center justify-center"
      >
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 max-h-[70vh] flex items-center justify-center bg-black/40">
          <img
            src={photo.src}
            alt={photo.caption}
            className="max-h-[68vh] max-w-[90vw] object-contain rounded-xl select-none"
          />
        </div>

        <div className="mt-4 text-center px-4">
          <p className="font-hand text-xl sm:text-2xl text-white font-medium drop-shadow">
            {photo.caption}
          </p>
          {photo.subtitle && (
            <p className="font-serif italic text-sm sm:text-base text-blush-200 mt-1">
              "{photo.subtitle}"
            </p>
          )}
          {photo.isWedding && (
            <span className="inline-block mt-2 px-3 py-0.5 rounded-full bg-romantic-rose text-white text-xs font-semibold">
              The Day Our Married Life Began 💍
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

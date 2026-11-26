import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import OpeningScreen from './components/OpeningScreen';
import HeroReferenceSection from './components/HeroReferenceSection';
import ProposalSection from './components/ProposalSection';
import StorySection from './components/StorySection';
import PolaroidGallery from './components/PolaroidGallery';
import BirthdayCard from './components/BirthdayCard';
import LightboxModal from './components/LightboxModal';
import FloatingEffects from './components/FloatingEffects';
import { PHOTOS } from './data/photos';
import { initMusic, toggleMusic, isMusicPlaying } from './utils/audio';

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [isProposalAccepted, setIsProposalAccepted] = useState(false);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const handleOpenSurprise = () => {
    setHasOpened(true);
    initMusic();
    setIsMusicOn(true);
  };

  const handleToggleMusic = () => {
    const newState = toggleMusic();
    setIsMusicOn(newState);
  };

  const handlePhotoClick = (index) => {
    setCurrentPhotoIndex(index);
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
  };

  const handlePrevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length);
  };

  const handleNextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % PHOTOS.length);
  };

  const handleReplay = () => {
    setIsProposalAccepted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToProposal = () => {
    const el = document.getElementById('proposal');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-romantic-ink font-sans bg-gradient-to-b from-[#fdf6f7] via-[#fffaf4] to-[#fbf1f3] relative selection:bg-blush-200 selection:text-romantic-rose">
      {/* Ambient background particles */}
      <FloatingEffects />

      {/* Opening Intro Gate */}
      <OpeningScreen onOpen={handleOpenSurprise} isGone={hasOpened} />

      {/* Main Content Area */}
      {hasOpened && (
        <div className="relative z-10 animate-fade-in flex flex-col min-h-screen">
          <Navbar
            isMusicOn={isMusicOn}
            onToggleMusic={handleToggleMusic}
            onScrollToProposal={scrollToProposal}
          />

          <main className="flex-1">
            {/* 1. Hero Polaroid Fan (inspired by reference image) */}
            <HeroReferenceSection onPhotoClick={handlePhotoClick} />

            {/* 2. Interactive YES / NO Proposal Section */}
            <ProposalSection
              isAccepted={isProposalAccepted}
              onYesAccepted={() => setIsProposalAccepted(true)}
            />

            {/* 3. Emotional Love Story Timeline Cards */}
            <StorySection />

            {/* 4. Complete 7-Year Scrapbook Memory Gallery */}
            <PolaroidGallery onPhotoClick={handlePhotoClick} />

            {/* 5. Final Emotional Birthday Card & Wedding Milestone */}
            <BirthdayCard
              onReplay={handleReplay}
              onPhotoClick={handlePhotoClick}
            />
          </main>

          {/* Footer */}
          <footer className="py-8 text-center text-xs font-serif text-romantic-ink/60 border-t border-blush-200/40">
            <p>7 Years Down, Forever To Go… ❤️</p>
            <p className="font-hand text-sm text-blush-600 mt-1">
              Created with infinite love for Hadhila on her special day ♡
            </p>
          </footer>
        </div>
      )}

      {/* Full-screen Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        photo={PHOTOS[currentPhotoIndex]}
        currentIndex={currentPhotoIndex}
        totalCount={PHOTOS.length}
        onClose={handleCloseLightbox}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
      />
    </div>
  );
}

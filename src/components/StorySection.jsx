import React from 'react';
import { Heart, Sparkles, BookOpen, Clock, Coffee, Compass } from 'lucide-react';

export default function StorySection() {
  const storyCards = [
    {
      step: '01',
      title: 'The Day It All Began',
      quote: '7 years ago, you became a beautiful part of my life.',
      desc: 'From our very first shy smiles to the moment I realized you were the person I had been waiting for all along.',
      icon: Clock,
      tag: 'Year 2019',
      tilt: '-rotate-1',
    },
    {
      step: '02',
      title: 'Our Wild & Sweet Journey',
      quote: "Since then, we've shared countless memories, smiles, silly fights, adventures and unconditional love.",
      desc: 'Every road trip, every bike ride in the wind, every quiet cup of tea, and even the goofy arguments that ended in laughter.',
      icon: Compass,
      tag: 'Adventures',
      tilt: 'rotate-1',
    },
    {
      step: '03',
      title: 'Growing Side By Side',
      quote: "We've grown together, learned together and built a beautiful life together.",
      desc: 'Supporting each other through every chapter, learning how to love deeper, and watching our little world blossom with warmth.',
      icon: Coffee,
      tag: 'Togetherness',
      tilt: '-rotate-1',
    },
    {
      step: '04',
      title: 'My Forever Choice',
      quote: 'And if I could go back and choose again, I would still choose YOU.',
      desc: 'In every version of my life, across every lifetime, it will always be you. You are my home.',
      icon: Heart,
      tag: 'Forever',
      tilt: 'rotate-1',
      highlight: true,
    },
  ];

  return (
    <section id="story" className="py-16 md:py-24 px-4 bg-gradient-to-b from-transparent via-[#fcf5ed]/60 to-transparent relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush-100 text-blush-700 text-xs font-sans font-semibold tracking-wider uppercase mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Our 7-Year Chapter</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-romantic-ink font-semibold mb-3">
            The Story of Us
          </h2>
          <p className="font-hand text-xl sm:text-2xl text-romantic-gold">
            Every love story is special, but ours is my favourite masterpiece.
          </p>
        </div>

        {/* Story Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {storyCards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 shadow-md hover:shadow-xl ${
                  card.highlight
                    ? 'bg-gradient-to-br from-[#fff7f8] to-[#fce4ec] border-2 border-blush-300'
                    : 'bg-white/85 backdrop-blur-sm border border-stone-100'
                } ${card.tilt}`}
              >
                {/* Scrapbook washi tape visual */}
                <div className="absolute -top-3 left-10 w-16 h-4 bg-[#f1dfcd]/80 border border-stone-200/50 shadow-xs rotate-[-3deg]" />

                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-xs font-bold px-3 py-1 rounded-full bg-blush-100 text-blush-700 tracking-wider">
                    {card.tag}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-blush-50 text-romantic-rose flex items-center justify-center">
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-romantic-ink mb-2">
                  {card.title}
                </h3>

                <blockquote className="font-serif italic text-lg sm:text-xl text-romantic-rose my-3 font-medium border-l-2 border-romantic-rose/40 pl-3">
                  "{card.quote}"
                </blockquote>

                <p className="font-sans text-sm sm:text-base text-romantic-ink/75 leading-relaxed mt-3">
                  {card.desc}
                </p>

                {card.highlight && (
                  <div className="mt-4 pt-3 border-t border-blush-200/60 flex items-center gap-1.5 text-xs font-hand text-romantic-rose">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>My heart belongs to you, Hadhila ❤️</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 7 Beautiful Years Milestone Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white/70 backdrop-blur-sm border border-blush-200 text-center shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-blush-200">
            <div className="p-2">
              <div className="font-script text-4xl sm:text-5xl text-romantic-rose">7</div>
              <div className="font-serif text-sm text-romantic-ink/80 mt-1">Years Together</div>
            </div>
            <div className="p-2">
              <div className="font-script text-4xl sm:text-5xl text-romantic-rose">2,556+</div>
              <div className="font-serif text-sm text-romantic-ink/80 mt-1">Days of Love</div>
            </div>
            <div className="p-2">
              <div className="font-script text-4xl sm:text-5xl text-romantic-rose">∞</div >
              <div className="font-serif text-sm text-romantic-ink/80 mt-1">Laughs & Hugs</div>
            </div>
            <div className="p-2">
              <div className="font-script text-4xl sm:text-5xl text-romantic-rose">1</div>
              <div className="font-serif text-sm text-romantic-ink/80 mt-1">Forever Miracle ❤️</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

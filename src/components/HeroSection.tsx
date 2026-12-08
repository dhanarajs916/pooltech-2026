import { useState } from 'react';
import { ChevronLeft, ChevronRight, Droplets } from 'lucide-react';
import { HERO_SLIDES } from '../data/pooltechData';

interface HeroSectionProps {
  onExploreClick: () => void;
  onConsultClick: () => void;
}

export default function HeroSection({ onConsultClick }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const slide = HERO_SLIDES[activeSlide];

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-[680px] sm:min-h-[760px] lg:min-h-[850px] flex flex-col justify-between pt-24 pb-8 sm:pb-10 overflow-hidden bg-sky-950"
    >
      {/* Official Hero Pool Swimmer Background */}
      <img
        src="/assets/aistudio/Gemini_Generated_Image_njqgyznjqgyznjqg_9ee35ea1.png"
        alt="Swimmer gliding across crystal clear blue swimming pool"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center select-none"
      />
      {/* Top gradient scrim for crisp navbar legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/85 via-black/40 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-sky-950/50 to-transparent pointer-events-none"
      />

      {/* Center Display Wordmark Matching Official Hero Composition */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col items-center justify-center py-12 sm:py-16">
        <h1 className="sr-only">POOLTECH International</h1>
        <div className="w-full max-w-3xl mx-auto flex justify-center">
          <img
            src="/assets/aistudio/hero_text_494343dc.png"
            alt="POOLTECH International"
            referrerPolicy="no-referrer"
            className="w-[92%] sm:w-[82%] max-w-[740px] h-auto object-contain select-none drop-shadow-[0_6px_24px_rgba(0,40,90,0.25)]"
          />
        </div>
      </div>

      {/* Bottom Translucent Glass Showcase Bar + Carousel Dots */}
      <div className="relative z-10 max-w-[740px] mx-auto w-full px-4 sm:px-6">
        <div className="rounded-xl bg-sky-500/30 backdrop-blur-md border border-white/30 p-2 sm:p-2.5 shadow-xl">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            {/* Compact Thumbnail Image */}
            <div className="w-full sm:w-44 h-28 sm:h-[84px] rounded-lg overflow-hidden bg-sky-900/50 relative shrink-0">
              {!imgError[slide.id] ? (
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError((prev) => ({ ...prev, [slide.id]: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-700 to-sky-900 text-sky-100 p-3 text-center">
                  <Droplets className="w-5 h-5 mb-1 text-sky-300" aria-hidden="true" />
                  <span className="text-[11px] font-medium">{slide.highlight}</span>
                </div>
              )}
            </div>

            {/* Compact Slide Content */}
            <div className="flex-1 flex items-center justify-between gap-2.5 text-left px-1 sm:pr-1.5">
              <div
                onClick={onConsultClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onConsultClick();
                  }
                }}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-md"
              >
                <h2 className="font-display text-sm sm:text-[15px] font-semibold text-white leading-snug text-balance">
                  {slide.title}
                </h2>
                <p className="mt-0.5 text-xs text-white/90 leading-relaxed line-clamp-2">
                  {slide.description}
                </p>
              </div>

              <div className="hidden md:flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Dot Indicators */}
        <div className="mt-3.5 flex items-center justify-center gap-2" role="tablist" aria-label="Hero highlights">
          {HERO_SLIDES.map((item, idx) => {
            const active = idx === activeSlide;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${idx + 1}: ${item.title}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                  active ? 'w-2.5 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

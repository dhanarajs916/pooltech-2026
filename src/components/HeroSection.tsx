import { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { Droplets } from 'lucide-react';
import { HERO_SLIDES } from '../data/pooltechData';
import WaterSplashCanvas from './WaterSplashCanvas';
import LazyImage from './LazyImage';

interface HeroSectionProps {
  onExploreClick: () => void;
  onConsultClick: () => void;
}

export default function HeroSection({ onConsultClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const slide = HERO_SLIDES[activeSlide];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);
  const logoY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.85, 0.15]);

  useEffect(() => {
    if (isPaused || HERO_SLIDES.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, activeSlide]);

  const handleScrollDown = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[100svh] sm:min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-5 sm:pb-6 overflow-hidden bg-sky-950"
    >
      {/* Hero Pool Swimmer Background with Layered Depth Parallax */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: bgY, scale: bgScale, willChange: 'transform' }
        }
        className="absolute inset-x-0 -top-[22%] -bottom-[6%] pointer-events-none select-none"
      >
        <img
          src="./assets/pooltech/hero_swimmer.webp"
          alt="Swimmer gliding across crystal clear blue swimming pool"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[58%_50%] md:object-center"
        />
      </motion.div>
      {/* Top gradient scrim extending downward for crisp logo & navbar legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-56 sm:h-64 bg-gradient-to-b from-black/90 via-black/55 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-sky-950/55 to-transparent pointer-events-none"
      />

      {/* Interactive Cursor Water Ripple & Light Splash Droplet Canvas */}
      <WaterSplashCanvas containerRef={heroRef} />

      {/* Center Display Wordmark Matching Official Hero Composition (Floating Parallax Layer) */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: logoY, opacity: logoOpacity, willChange: 'transform, opacity' }
        }
        className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col items-center justify-center py-6 sm:py-10 mt-2 sm:mt-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <h1 className="sr-only">POOLTECH International</h1>
          <div className="w-full max-w-3xl mx-auto flex justify-center">
            <img
              src="./assets/aistudio/herotext-new_74174a3a.webp"
              alt="POOLTECH International"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-[92%] sm:w-[82%] max-w-[740px] h-auto object-contain select-none drop-shadow-[0_6px_24px_rgba(0,40,90,0.25)]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Translucent Glass Showcase Bar + Scroll Mouse */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-[740px] mx-auto w-full px-4 sm:px-6"
      >
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="rounded-xl bg-sky-500/30 backdrop-blur-md border border-white/30 p-2 sm:p-2.5 shadow-xl overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={onConsultClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onConsultClick();
                }
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-lg"
            >
              {/* Compact Thumbnail Image */}
              <div className="w-full sm:w-44 h-28 sm:h-[84px] rounded-lg overflow-hidden bg-sky-900/50 relative shrink-0">
                {!imgError[slide.id] ? (
                  <LazyImage
                    src={slide.image}
                    alt={slide.imageAlt}
                    loading="eager"
                    wrapperClassName="w-full h-full"
                    placeholderClassName="opacity-30"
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
              <div className="flex-1 text-left px-1 sm:pr-2">
                <h2 className="font-display text-sm sm:text-[15px] font-semibold text-white leading-snug text-balance">
                  {slide.title}
                </h2>
                <p className="mt-0.5 text-xs text-white/90 leading-relaxed line-clamp-2">
                  {slide.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Dot Indicators */}
        <div className="mt-3 flex items-center justify-center gap-2" role="tablist" aria-label="Hero highlights">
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

        {/* Center Bottom Animated Scroll-Down Mouse Indicator */}
        <div className="mt-4 sm:mt-5 flex justify-center">
          <button
            type="button"
            onClick={handleScrollDown}
            aria-label="Scroll down to explore PoolTech"
            className="group flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-full p-1"
          >
            <span className="w-[24px] h-[38px] rounded-full border-2 border-white/85 group-hover:border-white bg-black/10 group-hover:bg-white/10 transition-colors flex justify-center pt-[7px] shadow-[0_2px_10px_rgba(0,0,0,0.2)]">
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 10, 0], opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[3px] h-[7px] rounded-full bg-white"
              />
            </span>
            <motion.svg
              aria-hidden="true"
              width="12"
              height="7"
              viewBox="0 0 12 7"
              fill="none"
              animate={{ y: [0, 3, 0], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="text-white/85 group-hover:text-white"
            >
              <path
                d="M1 1L6 6L11 1"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </button>
        </div>
      </motion.div>
    </section>
  );
}

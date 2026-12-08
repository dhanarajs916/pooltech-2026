import { useState, useEffect, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/pooltechData';
import Reveal from './Reveal';

const CARD_TRANSITION = {
  duration: 0.55,
  ease: [0.16, 1, 0.36, 1] as const,
};

function QuoteMark({ className = '' }: { className?: string }) {
  const gradientId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="36" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#005CFC" />
          <stop offset="100%" stopColor="#13A0DC" />
        </linearGradient>
      </defs>
      <path
        d="M15.4 0H6.2C2.78 0 0 2.78 0 6.2V15.4C0 17.61 1.79 19.4 4 19.4H9.6C9.24 22.18 7.05 24.3 3.9 25.05L2.4 25.4V28H4.6C11.4 28 15.8 23.15 15.8 15.2V0.4C15.8 0.18 15.62 0 15.4 0ZM35.6 0H26.4C22.98 0 20.2 2.78 20.2 6.2V15.4C20.2 17.61 21.99 19.4 24.2 19.4H29.8C29.44 22.18 27.25 24.3 24.1 25.05L22.6 25.4V28H24.8C31.6 28 36 23.15 36 15.2V0.4C36 0.18 35.82 0 35.6 0Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
}

function TestimonialCardContent({
  item,
  featured = true,
}: {
  item: TestimonialItem;
  featured?: boolean;
}) {
  return (
    <div className="flex flex-col h-full justify-between text-left">
      <div>
        <QuoteMark className={featured ? 'w-8 h-6 mb-4' : 'w-7 h-5 mb-3.5 opacity-85'} />
        <p className="leading-relaxed text-black text-sm sm:text-[15px]">
          {item.quote}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-sky-100">
        <p className="font-display font-semibold text-black text-base sm:text-[17px]">
          {item.name}
        </p>
        <p className="mt-0.5 text-neutral-800 font-medium text-xs sm:text-sm">
          {item.location}
        </p>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goTo = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      goNext();
    }, 6500);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused]);

  const activeItem = TESTIMONIALS[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative bg-white pt-12 pb-6 sm:pt-16 sm:pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Header with Site Theme Gradient Title */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black">
            Testimonials
          </p>
          <h2 className="mt-2 heading-what-we-offer text-3xl sm:text-4xl tracking-tight text-balance inline-block">
            What Our Client Say!
          </h2>
        </Reveal>

        {/* Orbital Depth Carousel Stage */}
        <Reveal
          delay={0.08}
          className="mt-10 sm:mt-12 relative flex items-center justify-center"
        >
          <div
            className="relative w-full flex items-center justify-center"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
          >
            {/* Left Navigation Arrow (Desktop & Tablet Outer Edge) */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white hover:bg-sky-50 text-[#008CE6] border border-sky-100 shadow-lg shadow-sky-950/10 transition-all duration-150 shrink-0 z-30 mr-2 lg:mr-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Desktop/Tablet: Persistent Orbital 3D Depth Stack */}
            <div className="hidden md:flex relative items-center justify-center w-full max-w-[920px] h-[305px]">
              {TESTIMONIALS.map((item, idx) => {
                let offset = (idx - activeIndex + total) % total;
                if (offset > Math.floor(total / 2)) {
                  offset -= total;
                }

                const isCenter = offset === 0;
                const isLeft = offset === -1;
                const isRight = offset === 1;
                const isVisible = isCenter || isLeft || isRight;

                const targetX = isCenter ? 0 : isLeft ? -285 : isRight ? 285 : 0;
                const targetScale = isCenter ? 1 : isVisible ? 0.85 : 0.72;
                const targetOpacity = isCenter ? 1 : isVisible ? 0.56 : 0;
                const targetZIndex = isCenter ? 20 : isVisible ? 10 : 0;

                return (
                  <motion.div
                    key={item.id}
                    initial={false}
                    animate={{
                      x: targetX,
                      scale: targetScale,
                      opacity: targetOpacity,
                      zIndex: targetZIndex,
                    }}
                    transition={CARD_TRANSITION}
                    style={{ originX: 0.5, originY: 0.5 }}
                    className={`absolute w-[400px] lg:w-[420px] h-[290px] rounded-2xl p-[1.2px] ${
                      isCenter
                        ? 'bg-gradient-to-br from-[#38A9F0]/65 via-[#8FD3FA]/35 to-sky-100 shadow-[0_20px_50px_-14px_rgba(0,90,156,0.18)]'
                        : 'bg-gradient-to-br from-sky-200/70 to-sky-100/60 shadow-md shadow-sky-950/5'
                    } ${!isVisible ? 'pointer-events-none' : ''}`}
                  >
                    {isCenter ? (
                      <div className="w-full h-full rounded-[15px] bg-white p-7 sm:p-8">
                        <TestimonialCardContent item={item} featured />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => (isLeft ? goPrev() : goNext())}
                        tabIndex={isVisible ? 0 : -1}
                        aria-label={`Read testimonial from ${item.name}`}
                        className="w-full h-full rounded-[15px] bg-white p-7 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                      >
                        <TestimonialCardContent item={item} featured={false} />
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile: Smooth Soft Scale + Fade Depth Transition */}
            <div className="md:hidden relative w-full max-w-[400px] h-[305px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.94, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -6 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/65 via-[#8FD3FA]/35 to-sky-100 shadow-[0_20px_50px_-14px_rgba(0,90,156,0.18)]"
                >
                  <div className="w-full h-full rounded-[15px] bg-white p-6 sm:p-7">
                    <TestimonialCardContent item={activeItem} featured />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Navigation Arrow (Desktop & Tablet Outer Edge) */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white hover:bg-sky-50 text-[#008CE6] border border-sky-100 shadow-lg shadow-sky-950/10 transition-all duration-150 shrink-0 z-30 ml-2 lg:ml-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>

        {/* Pagination Dots + Mobile Arrows */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-sky-50 text-[#008CE6] border border-sky-100 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            className="flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Client testimonials"
          >
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show testimonial from ${item.name}`}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6] ${
                    active
                      ? 'w-2.5 bg-gradient-to-r from-[#005CFC] to-[#13A0DC]'
                      : 'w-2.5 bg-sky-200 hover:bg-sky-300'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-sky-50 text-[#008CE6] border border-sky-100 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

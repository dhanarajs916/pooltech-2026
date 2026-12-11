import { useState } from 'react';
import { SERVICE_PILLARS } from '../data/pooltechData';
import Reveal from './Reveal';
import AquaTiltCard from './AquaTiltCard';

interface ServicesSectionProps {
  onExploreAbout: () => void;
  onExploreServices: () => void;
}

export default function ServicesSection({
  onExploreAbout,
  onExploreServices,
}: ServicesSectionProps) {
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);

  return (
    <section
      id="about"
      className="relative bg-white overflow-hidden"
    >
      {/* Unified Wave Backdrop Behind Lower Half */}
      <img
        src="./assets/aistudio/bg_8b50b7e8.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-x-0 bottom-0 w-full h-[90%] sm:h-[86%] object-fill origin-bottom animate-wave-swell pointer-events-none select-none"
      />

      {/* Seamless Animated Water-Wave Layers for "What We Offer ?" */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[66%] sm:h-[60%] overflow-hidden pointer-events-none select-none"
      >
        <svg
          viewBox="0 0 2880 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 w-[200%] h-36 sm:h-48 animate-wave-reverse opacity-55"
        >
          <path
            d="M0 56 C60 22, 180 22, 240 56 S420 90, 480 56 S660 22, 720 56 S900 90, 960 56 S1140 22, 1200 56 S1380 90, 1440 56 S1620 22, 1680 56 S1860 90, 1920 56 S2100 22, 2160 56 S2340 90, 2400 56 S2580 22, 2640 56 S2820 90, 2880 56 V320 H0 Z"
            fill="#CFEAFF"
            fillOpacity="0.48"
          />
          <path
            d="M0 56 C60 22, 180 22, 240 56 S420 90, 480 56 S660 22, 720 56 S900 90, 960 56 S1140 22, 1200 56 S1380 90, 1440 56 S1620 22, 1680 56 S1860 90, 1920 56 S2100 22, 2160 56 S2340 90, 2400 56 S2580 22, 2640 56 S2820 90, 2880 56"
            stroke="#A5DBFF"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
        </svg>

        <svg
          viewBox="0 0 2880 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-8 sm:top-12 w-[200%] h-40 sm:h-52 animate-wave-slow opacity-65"
        >
          <path
            d="M0 50 C90 16, 270 16, 360 50 S630 84, 720 50 S990 16, 1080 50 S1350 84, 1440 50 S1710 16, 1800 50 S2070 84, 2160 50 S2430 16, 2520 50 S2790 84, 2880 50 V320 H0 Z"
            fill="#DEF0FF"
            fillOpacity="0.52"
          />
        </svg>
      </div>

      {/* Top: Who We Are */}
      <Reveal className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 sm:pb-12 text-center">
        <h2 className="heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
          Who We Are
        </h2>
        <p className="mt-5 text-base sm:text-xl text-slate-900 leading-relaxed max-w-4xl mx-auto font-normal">
          POOLTECH INTERNATIONAL is been established at Dec 2010 by a group of expert engineers who has a long experience in Oman &amp; Middle East with an expertise in building swimming pool with necessary credentials to design and install a pool of highest standard. Our expertise&apos;s ensure that your pool is constructed and maintained well.
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={onExploreAbout}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-[#38A9F0] bg-white/95 hover:bg-sky-50 text-[#008CE6] text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
          >
            More About Us
          </button>
        </div>
      </Reveal>

      {/* Bottom: What We Offer ? (Balanced Staggered 5-Service Cards + Narrative Split) */}
      <div
        id="services"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-28 sm:pb-36"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns: 5 Official Services with Signature Overlapping Wave Graphic */}
          <Reveal delay={0.08} className="lg:col-span-7">
            {/* Mobile Sequential Order (1 to 5) */}
            <div className="grid grid-cols-1 gap-4 sm:hidden">
              {SERVICE_PILLARS.map((pillar) => {
                const isSelected = selectedPillar === pillar.number;
                return (
                  <AquaTiltCard
                    key={pillar.number}
                    maxTilt={3}
                    surfaceOverlay={false}
                    className={`rounded-2xl p-[1.2px] ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#007DF2] via-[#38A9F0] to-[#BAE6FD] shadow-md'
                        : 'bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/30 hover:shadow-lg hover:shadow-sky-900/10'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPillar((prev) =>
                          prev === pillar.number ? null : pillar.number
                        )
                      }
                      className="relative z-10 overflow-hidden w-full h-full text-left rounded-[15px] bg-white/92 hover:bg-white p-5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                    >
                      <span
                        aria-hidden="true"
                        className="aqua-surface-shimmer pointer-events-none absolute inset-0 rounded-[inherit]"
                      />
                      <div className="relative z-10">
                        <span className="font-display text-4xl font-bold tabular-nums leading-none block bg-gradient-to-b from-[#0075EB] via-[#1C98EE] to-[#B8E3FC] bg-clip-text text-transparent">
                          {Number(pillar.number)}
                        </span>
                        <h3 className="mt-2.5 font-sans text-sm font-semibold text-slate-900 leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                          {pillar.summary}
                        </p>
                      </div>
                    </button>
                  </AquaTiltCard>
                );
              })}
            </div>

            {/* Tablet & Desktop Balanced Staggered 2-Column Layout (1, 3, 5 left | Wave + 2, 4 right) */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-4 items-start">
              {/* Left Column: Cards 1, 3 & 5 */}
              <div className="grid grid-cols-1 gap-4 sm:pt-3">
                {[SERVICE_PILLARS[0], SERVICE_PILLARS[2], SERVICE_PILLARS[4]].map((pillar) => {
                  const isSelected = selectedPillar === pillar.number;
                  return (
                    <AquaTiltCard
                      key={pillar.number}
                      maxTilt={3.2}
                      surfaceOverlay={false}
                      className={`rounded-2xl p-[1.2px] ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#007DF2] via-[#38A9F0] to-[#BAE6FD] shadow-md'
                          : 'bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/30 hover:shadow-lg hover:shadow-sky-900/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPillar((prev) =>
                            prev === pillar.number ? null : pillar.number
                          )
                        }
                        className="relative z-10 overflow-hidden w-full h-full text-left rounded-[15px] bg-white/92 hover:bg-white p-5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                      >
                        <span
                          aria-hidden="true"
                          className="aqua-surface-shimmer pointer-events-none absolute inset-0 rounded-[inherit]"
                        />
                        <div className="relative z-10">
                          <span className="font-display text-4xl sm:text-[40px] font-bold tabular-nums leading-none block bg-gradient-to-b from-[#0075EB] via-[#1C98EE] to-[#B8E3FC] bg-clip-text text-transparent">
                            {Number(pillar.number)}
                          </span>
                          <h3 className="mt-2.5 font-sans text-sm font-semibold text-slate-900 leading-snug">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                            {pillar.summary}
                          </p>
                        </div>
                      </button>
                    </AquaTiltCard>
                  );
                })}
              </div>

              {/* Right Column: Overlapping Wave Graphic + Cards 2 & 4 */}
              <div className="grid grid-cols-1 gap-4">
                {/* Interactive Brand Wave Card overlapping top-right of Card 1 */}
                <div className="wave-hover-card group sm:-ml-10 relative z-20 rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/30 hover:from-[#007DF2] hover:via-[#38A9F0] hover:to-[#BAE6FD] transition-colors duration-200">
                  <button
                    type="button"
                    onClick={onExploreServices}
                    aria-label="Explore all PoolTech services: Design, Build, Maintain since December 2010"
                    className="relative w-full flex flex-col justify-start text-left rounded-[15px] bg-white/92 backdrop-blur-sm overflow-hidden h-28 sm:h-[124px] px-4 pt-4.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                  >
                    {/* Purposeful Trust Stat anchored at top */}
                    <div className="relative z-10 w-full">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#008CE6] leading-tight">
                        Est. Dec 2010 &bull; Oman &amp; India
                      </p>
                      <p className="mt-0.5 font-display text-sm sm:text-[15px] font-bold text-[#04284D] leading-tight">
                        Design &bull; Build &bull; Maintain
                      </p>
                    </div>

                    {/* Hover-Animated Multi-Layer Waves anchored cleanly below text */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none translate-y-1 group-hover:translate-y-0 transition-transform duration-500 ease-out"
                    >
                      <svg
                        viewBox="0 0 2880 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-[200%] h-full animate-card-wave-2"
                      >
                        <path
                          d="M0 80 C120 62, 240 62, 360 80 S600 98, 720 80 S960 62, 1080 80 S1320 98, 1440 80 S1680 62, 1800 80 S2040 98, 2160 80 S2400 62, 2520 80 S2760 98, 2880 80 V120 H0 Z"
                          fill="#7F96DB"
                          fillOpacity="0.52"
                        />
                      </svg>
                      <svg
                        viewBox="0 0 2880 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-[200%] h-full animate-card-wave-1"
                      >
                        <path
                          d="M0 86 C180 66, 540 66, 720 86 S1260 106, 1440 86 S1980 66, 2160 86 S2700 106, 2880 86 V120 H0 Z"
                          fill="#2E7DE8"
                          fillOpacity="0.58"
                        />
                      </svg>
                      <svg
                        viewBox="0 0 2880 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-[200%] h-full animate-card-wave-3"
                      >
                        <path
                          d="M0 92 C60 76, 180 76, 240 92 S420 108, 480 92 S660 76, 720 92 S900 108, 960 92 S1140 76, 1200 92 S1380 108, 1440 92 S1620 76, 1680 92 S1860 108, 1920 92 S2100 76, 2160 92 S2340 108, 2400 92 S2580 76, 2640 92 S2820 108, 2880 92 V120 H0 Z"
                          fill="#42B8F0"
                          fillOpacity="0.68"
                        />
                        <path
                          d="M0 92 C60 76, 180 76, 240 92 S420 108, 480 92 S660 76, 720 92 S900 108, 960 92 S1140 76, 1200 92 S1380 108, 1440 92 S1620 76, 1680 92 S1860 108, 1920 92 S2100 76, 2160 92 S2340 108, 2400 92 S2580 76, 2640 92 S2820 108, 2880 92"
                          stroke="#7DD3FC"
                          strokeOpacity="0.9"
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>
                  </button>
                </div>

                {[SERVICE_PILLARS[1], SERVICE_PILLARS[3]].map((pillar) => {
                  const isSelected = selectedPillar === pillar.number;
                  return (
                    <AquaTiltCard
                      key={pillar.number}
                      maxTilt={3.2}
                      surfaceOverlay={false}
                      className={`rounded-2xl p-[1.2px] ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#007DF2] via-[#38A9F0] to-[#BAE6FD] shadow-md'
                          : 'bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/30 hover:shadow-lg hover:shadow-sky-900/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPillar((prev) =>
                            prev === pillar.number ? null : pillar.number
                          )
                        }
                        className="relative z-10 overflow-hidden w-full h-full text-left rounded-[15px] bg-white/92 hover:bg-white p-5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                      >
                        <span
                          aria-hidden="true"
                          className="aqua-surface-shimmer pointer-events-none absolute inset-0 rounded-[inherit]"
                        />
                        <div className="relative z-10">
                          <span className="font-display text-4xl sm:text-[40px] font-bold tabular-nums leading-none block bg-gradient-to-b from-[#0075EB] via-[#1C98EE] to-[#B8E3FC] bg-clip-text text-transparent">
                            {Number(pillar.number)}
                          </span>
                          <h3 className="mt-2.5 font-sans text-sm font-semibold text-slate-900 leading-snug">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                            {pillar.summary}
                          </p>
                        </div>
                      </button>
                    </AquaTiltCard>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right 5 Columns: What We Offer ? Narrative */}
          <Reveal delay={0.16} className="lg:col-span-5 lg:pl-3">
            <h2 className="heading-what-we-offer text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              What We Offer ?
            </h2>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0075EB]">
              From Vision to Reality &bull; Design &bull; Build &bull; Maintain
            </p>
            <div className="mt-4 space-y-4 text-sm sm:text-[15px] text-[#0D5B9E] leading-relaxed">
              <p>
                We don&apos;t just build swimming pools—we bring architectural concepts to life across residential villas, rooftop decks, hillside resorts, and hospitality properties in Oman and India. From initial structural and electro-mechanical drawings to full civil execution, every project is engineered for long-term clarity and reliability.
              </p>
              <p>
                We also supply a complete range of swimming pool equipment and materials under one roof—including filtration plants, pumps, UV sterilizers, salt chlorinators, underwater LED lighting, and custom spa, sauna, and steam room systems from leading brands at competitive dealer prices, backed by dedicated installation guidance and warranty support.
              </p>
            </div>

            {selectedPillar && (
              <div className="mt-5 rounded-xl bg-white/80 border border-sky-200/80 px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-[#005A9C]">
                  {SERVICE_PILLARS.find((p) => p.number === selectedPillar)?.title}:
                </span>{' '}
                {SERVICE_PILLARS.find((p) => p.number === selectedPillar)?.details}
              </div>
            )}

            <div className="mt-7">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-medium shadow-md shadow-sky-500/20 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
              >
                Explore All Services
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom Scalloped Wave Transition into Projects Section */}
      <div
        aria-hidden="true"
        className="relative z-10 -mt-12 sm:-mt-16 pointer-events-none leading-none overflow-hidden h-14 sm:h-20"
      >
        <svg
          viewBox="0 0 2880 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-y-0 left-0 w-[200%] h-full animate-wave-reverse"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32 C90 8, 270 8, 360 32 S630 56, 720 32 S990 8, 1080 32 S1350 56, 1440 32 S1710 8, 1800 32 S2070 56, 2160 32 S2430 8, 2520 32 S2790 56, 2880 32 V84 H0 Z"
            fill="#FFFFFF"
            fillOpacity="0.55"
          />
        </svg>
        <svg
          viewBox="0 0 2880 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-y-0 left-0 w-[200%] h-full animate-wave-slow"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44 C60 20, 180 20, 240 44 S420 68, 480 44 S660 20, 720 44 S900 68, 960 44 S1140 20, 1200 44 S1380 68, 1440 44 S1620 20, 1680 44 S1860 68, 1920 44 S2100 20, 2160 44 S2340 68, 2400 44 S2580 20, 2640 44 S2820 68, 2880 44 V84 H0 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}

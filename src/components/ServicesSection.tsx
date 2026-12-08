import { useState } from 'react';
import { SERVICE_PILLARS } from '../data/pooltechData';

interface ServicesSectionProps {
  onExplorePools: () => void;
  onRequestConsultation: (topic?: string) => void;
}

export default function ServicesSection({
  onExplorePools,
  onRequestConsultation,
}: ServicesSectionProps) {
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);

  return (
    <section
      id="about"
      className="relative bg-white overflow-hidden"
    >
      {/* Unified Wave Backdrop Behind Lower Half */}
      <img
        src="/assets/aistudio/bg_8b50b7e8.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-x-0 bottom-0 w-full h-[90%] sm:h-[86%] object-fill pointer-events-none select-none"
      />

      {/* Top: Who We Are */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 sm:pb-12 text-center">
        <h2 className="heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
          Who We Are
        </h2>
        <p className="mt-5 text-base sm:text-xl text-slate-900 leading-relaxed max-w-4xl mx-auto font-normal">
          POOLTECH INTERNATIONAL is been established at Dec 2010 by a group of expert engineers who has a long experience in Oman &amp; Middle East with an expertise in building swimming pool with necessary credentials to design and install a pool of highest standard. Our expertise&apos;s ensure that your pool is constructed and maintained well.
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={onExplorePools}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-[#38A9F0] bg-white/95 hover:bg-sky-50 text-[#008CE6] text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
          >
            Explore Our Pools
          </button>
        </div>
      </div>

      {/* Bottom: What We Offer ? (Strict Staggered 2-Column + Narrative Split) */}
      <div
        id="services"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-28 sm:pb-36"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Columns: Staggered 4-Step Cards with Overlapping Wave Graphic */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              {/* Left Column: Cards 1 & 3 */}
              <div className="grid grid-cols-1 gap-4 sm:pt-4">
                {[SERVICE_PILLARS[0], SERVICE_PILLARS[2]].map((pillar) => {
                  const isSelected = selectedPillar === pillar.number;
                  return (
                    <div
                      key={pillar.number}
                      className={`rounded-2xl p-[1.2px] transition-all duration-150 ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#007DF2] via-[#38A9F0] to-[#BAE6FD] shadow-md'
                          : 'bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPillar((prev) =>
                            prev === pillar.number ? null : pillar.number
                          )
                        }
                        className="w-full h-full text-left rounded-[15px] bg-white/85 backdrop-blur-sm hover:bg-white/95 p-5 sm:p-6 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                      >
                        <span className="font-display text-4xl sm:text-[42px] font-bold tabular-nums leading-none block bg-gradient-to-b from-[#0075EB] via-[#1C98EE] to-[#B8E3FC] bg-clip-text text-transparent">
                          {Number(pillar.number)}
                        </span>
                        <h3 className="mt-3 font-sans text-sm font-semibold text-slate-800">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                          {pillar.summary}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Overlapping Wave Graphic + Cards 2 & 4 */}
              <div className="grid grid-cols-1 gap-4">
                {/* Wave Card overlapping top-right of Card 1 */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block sm:-ml-12 relative z-20 rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/80 via-[#8FD3FA]/35 to-white/30 shadow-sm"
                >
                  <div className="rounded-[15px] bg-white/90 overflow-hidden h-24 sm:h-26 flex items-end">
                    <img
                      src="/assets/aistudio/whatweoffer-wave_7c57b8cf.png"
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-bottom"
                    />
                  </div>
                </div>

                {[SERVICE_PILLARS[1], SERVICE_PILLARS[3]].map((pillar) => {
                  const isSelected = selectedPillar === pillar.number;
                  return (
                    <div
                      key={pillar.number}
                      className={`rounded-2xl p-[1.2px] transition-all duration-150 ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#007DF2] via-[#38A9F0] to-[#BAE6FD] shadow-md'
                          : 'bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPillar((prev) =>
                            prev === pillar.number ? null : pillar.number
                          )
                        }
                        className="w-full h-full text-left rounded-[15px] bg-white/85 backdrop-blur-sm hover:bg-white/95 p-5 sm:p-6 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                      >
                        <span className="font-display text-4xl sm:text-[42px] font-bold tabular-nums leading-none block bg-gradient-to-b from-[#0075EB] via-[#1C98EE] to-[#B8E3FC] bg-clip-text text-transparent">
                          {Number(pillar.number)}
                        </span>
                        <h3 className="mt-3 font-sans text-sm font-semibold text-slate-800">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                          {pillar.summary}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 6 Columns: What We Offer ? Narrative */}
          <div className="lg:col-span-6 lg:pl-4">
            <h2 className="heading-what-we-offer text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              What We Offer ?
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-[#0D5B9E] leading-relaxed">
              <p>
                We can help make that dream come true. The dream of having your very own pool. We can build it for you in the garden, or why not make excellent use of the space underneath the house? Your own pool would offer you a private and luxurious area for exercising, relaxing and entertaining. Not only can it be a healthy investment in your lifestyle, it could also be a smart investment in your property.
              </p>
              <p>
                In fact, you could really go for it and have your very own fitness complex at home since we also offer custom built spa, sauna and steam room installations. This type of health and leisure area in your own home is very much on trend.
              </p>
            </div>
            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  onRequestConsultation(
                    selectedPillar
                      ? `${SERVICE_PILLARS.find((p) => p.number === selectedPillar)?.title} Consultation`
                      : 'Free Pool Consultation'
                  )
                }
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-medium shadow-md shadow-sky-500/20 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
              >
                Get Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scalloped Wave Transition into Projects Section */}
      <div
        aria-hidden="true"
        className="relative z-10 -mt-12 sm:-mt-16 pointer-events-none leading-none"
      >
        <svg
          viewBox="0 0 1440 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-14 sm:h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C140 12 290 56 450 28C610 0 770 46 950 24C1120 4 1280 48 1440 20V84H0V40Z"
            fill="#FFFFFF"
            fillOpacity="0.55"
          />
          <path
            d="M0 54C160 22 330 68 510 38C690 8 860 58 1040 32C1200 10 1330 48 1440 30V84H0V54Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}

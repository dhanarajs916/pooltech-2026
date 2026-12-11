import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Layers,
  Lightbulb,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Waves,
} from 'lucide-react';
import { SERVICE_PILLARS } from '../data/pooltechData';
import Reveal from './Reveal';
import LazyImage from './LazyImage';

interface AboutPageProps {
  onNavigateHome: () => void;
  onExploreWork: () => void;
  onStartConsultation: (topic?: string) => void;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Study & 3D Concept',
    description:
      'We inspect site levels, surroundings, and architectural character to translate your vision into a clear 3D pool concept.',
  },
  {
    step: '02',
    title: 'Structural & MEP Drawings',
    description:
      'Our engineers prepare detailed RCC shell blueprints and electro-mechanical hydraulic layouts before civil work begins.',
  },
  {
    step: '03',
    title: 'Construction & Equipment',
    description:
      'Complete civil execution, waterproofing, tiling, and guided fitting of filtration, lighting, and sanitization systems.',
  },
  {
    step: '04',
    title: 'Commissioning & Care',
    description:
      'Pressure testing, balanced water start-up, genuine equipment warranties, and responsive after-sales technical support.',
  },
] as const;

const EQUIPMENT_CATEGORIES = [
  {
    title: 'Filtration & Hydraulics',
    description:
      'High-rate commercial and residential sand filters, quiet circulation pumps, surge-tank systems, and balanced piping valves.',
    icon: Waves,
  },
  {
    title: 'Sanitization & Water Clarity',
    description:
      'UV sterilizers, salt chlorinators, automated pH and chlorine dosing controllers, and certified swimming pool chemicals.',
    icon: Droplets,
  },
  {
    title: 'Lighting & Pool Hardware',
    description:
      'Underwater LED illumination, marine-grade SS-316 ladders, waterfall spouts, overflow deck gratings, and skimmers.',
    icon: Lightbulb,
  },
  {
    title: 'Spa, Sauna & Steam Suites',
    description:
      'Custom-engineered hydrotherapy spas, Finnish saunas, and aromatic steam rooms built for homes and hospitality retreats.',
    icon: Sparkles,
  },
] as const;

const KERALA_COVERAGE = [
  'Ernakulam',
  'Kottayam',
  'Idukki',
  'Thrissur',
  'Kozhikode',
  'Alappuzha',
  'Pathanamthitta',
  'Kollam',
] as const;

export default function AboutPage({
  onNavigateHome,
  onExploreWork,
  onStartConsultation,
}: AboutPageProps) {
  return (
    <div className="bg-white text-slate-800">
      {/* Compact Poolside Editorial Hero Banner */}
      <section
        id="about-hero"
        className="relative min-h-[430px] sm:min-h-[490px] flex flex-col justify-end pt-28 pb-20 sm:pb-24 overflow-hidden bg-sky-950"
      >
        <img
          src="./assets/aistudio/IMG-20261208-WA0539_214b3c77.webp"
          alt="Sunset hilltop infinity swimming pool engineered by PoolTech International"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
        {/* Deep top gradient for crisp logo/nav legibility + atmospheric bottom scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/85 via-sky-950/55 to-sky-950/80 pointer-events-none"
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-sky-200/90">
              <button
                type="button"
                onClick={onNavigateHome}
                className="hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-sm"
              >
                Home
              </button>
              <span aria-hidden="true" className="text-white/50">/</span>
              <span className="text-white">About Us</span>
            </nav>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight max-w-3xl text-balance">
              From Vision to Reality in Swimming Pool Engineering
            </h1>
            <p className="mt-4 text-sm sm:text-base text-sky-50/90 leading-relaxed max-w-2xl">
              Established in December 2010 by experienced pool engineers in Oman &amp; the Middle East, PoolTech International designs, builds, equips, and maintains enduring aquatic spaces across Oman and India.
            </p>
          </Reveal>
        </div>

        {/* Bottom Scalloped White Wave Edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-10 sm:h-14 pointer-events-none leading-none overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32C180 4 360 54 560 28C760 2 940 50 1140 24C1280 8 1370 28 1440 18V72H0V32Z"
              fill="#FFFFFF"
              fillOpacity="0.45"
            />
            <path
              d="M0 44C210 14 400 62 620 34C830 8 1020 56 1220 32C1330 18 1390 36 1440 28V72H0V44Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* Section 1: Company Story & Dual-Region Architectural Showcase */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Columns: Authentic Brand Story */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              Who We Are
            </p>
            <h2 className="mt-2 heading-what-we-offer text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              Built by Engineers, Driven by Lasting Craft
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <p>
                PoolTech International was founded in December 2010 in the Sultanate of Oman by a dedicated team of specialist engineers with deep experience across the Middle East. From day one, our focus has been clear: combining sound structural engineering with dependable filtration and hydraulic design so every swimming pool performs effortlessly for years.
              </p>
              <p>
                Today, we bring that same engineering discipline to both residential and hospitality clients across Oman and India—operating in India as Swimsolve PoolTech International LLP from Kochi, Kerala. Whether transforming a misty hillside plot, a private urban courtyard, or a luxury resort deck, we guide every project from initial concept right through commissioning and after-sales care.
              </p>
            </div>

            {/* Clean Typographic Pillars (Design • Build • Maintain) */}
            <div className="mt-8 pt-6 border-t border-sky-100 grid grid-cols-3 gap-4">
              <div>
                <p className="font-display text-base sm:text-lg font-bold text-[#005A9C]">Design</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  3D concepts, RCC &amp; MEP drawings
                </p>
              </div>
              <div className="border-l border-sky-100 pl-4">
                <p className="font-display text-base sm:text-lg font-bold text-[#005A9C]">Build</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Turnkey civil &amp; equipment supply
                </p>
              </div>
              <div className="border-l border-sky-100 pl-4">
                <p className="font-display text-base sm:text-lg font-bold text-[#005A9C]">Maintain</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Warranty &amp; after-sales support
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right 6 Columns: Dual Pool Showcase Framed in Site Theme */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <figure className="rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/70 via-[#8FD3FA]/30 to-sky-100 shadow-lg shadow-sky-950/5">
                <div className="h-full rounded-[15px] bg-white overflow-hidden flex flex-col">
                  <div className="h-56 sm:h-64 overflow-hidden">
                    <LazyImage
                      src="./assets/aistudio/IMG-20261208-WA0543_842e6375.webp"
                      alt="Luxury white villa courtyard swimming pool with date palms and timber decking"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-left">
                    <p className="text-xs font-semibold text-[#005A9C]">Oman &amp; Middle East</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Private residences &amp; luxury hospitality pools
                    </p>
                  </figcaption>
                </div>
              </figure>

              <figure className="rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/70 via-[#8FD3FA]/30 to-sky-100 shadow-lg shadow-sky-950/5 sm:mt-6">
                <div className="h-full rounded-[15px] bg-white overflow-hidden flex flex-col">
                  <div className="h-56 sm:h-64 overflow-hidden">
                    <LazyImage
                      src="./assets/aistudio/IMG-20261208-WA0545_1f8e9a50.webp"
                      alt="Traditional Kerala courtyard swimming pool with terracotta roofs at dusk"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-left">
                    <p className="text-xs font-semibold text-[#005A9C]">Kerala &amp; India</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Villa, resort &amp; nature-integrated pool builds
                    </p>
                  </figcaption>
                </div>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: From Concept to Reality (4-Stage Engineering Process on Soft Wave Band) */}
      <section className="relative bg-gradient-to-b from-[#F2F9FF] via-[#E5F4FF] to-[#F2F9FF] py-16 sm:py-22 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              How We Work
            </p>
            <h2 className="mt-2 heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              From Concept to Reality
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              Every great pool begins with a clear engineering plan. Here is how our team takes your space from raw site to crystal-clear water.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06} className="h-full">
                <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/40">
                  <div className="h-full rounded-[15px] bg-white/90 backdrop-blur-sm p-6 flex flex-col justify-between">
                    <div>
                      <span className="font-display text-4xl font-bold tabular-nums leading-none block bg-gradient-to-b from-[#0075EB] via-[#1C98EE] to-[#B8E3FC] bg-clip-text text-transparent">
                        {item.step}
                      </span>
                      <h3 className="mt-3.5 font-sans text-sm sm:text-[15px] font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Technical Support & Complete Pool Equipment Under One Roof */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Columns: 5 Official Technical Support Capabilities */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              Our Core Support
            </p>
            <h2 className="mt-2 heading-what-we-offer text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              Complete Pool Solutions Under One Roof
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              Beyond turnkey construction, we supply a complete range of swimming pool equipment and materials from leading brands at competitive dealer prices—backed end to end by our engineering team.
            </p>

            <ul className="mt-6 space-y-3">
              {SERVICE_PILLARS.map((service) => (
                <li key={service.number} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#008CE6] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {service.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right 7 Columns: Equipment & Systems Matrix */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EQUIPMENT_CATEGORIES.map((category) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.title}
                    className="rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/65 via-[#8FD3FA]/30 to-sky-100"
                  >
                    <div className="h-full rounded-[15px] bg-white p-6">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-[#008CE6] inline-flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Subtle Visual Strip */}
            <div className="mt-4 rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/60 via-[#8FD3FA]/30 to-sky-100">
              <div className="rounded-[15px] bg-sky-50/70 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Layers className="w-5 h-5 text-[#008CE6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Leading Brands at Dealer Prices
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Genuine filtration, circulation, lighting, and chemical systems sourced for long-term reliability.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onStartConsultation('Pool Equipment & Materials Inquiry')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-sky-100/70 border border-[#38A9F0] text-[#008CE6] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                >
                  <span>Request Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Oman & India Engineering Hubs + Seamless Closing CTA Over Wave Backdrop */}
      <section className="relative bg-gradient-to-b from-white via-[#EAF6FF] to-[#D6EEFF] pt-8 pb-28 sm:pt-10 sm:pb-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              Where We Operate
            </p>
            <h2 className="mt-2 heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              Our Oman &amp; India Hubs
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Oman Hub */}
            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/60 shadow-lg shadow-sky-950/5">
                <div className="h-full rounded-[15px] bg-white/95 backdrop-blur-sm p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <img
                        src="./assets/aistudio/oman_1_b6f21816.webp"
                        alt="Oman"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          Sultanate of Oman
                        </h3>
                        <p className="text-xs font-medium text-[#008CE6]">
                          PoolTech International Headquarters
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 text-sm text-slate-700">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#008CE6] shrink-0 mt-1" aria-hidden="true" />
                        <span>
                          Main Office at Ruwi (next to ONTC Bus Stand) &bull; P.O. Box 3176, Postal Code 111 Seeb, Sultanate of Oman
                        </span>
                      </p>
                      <p className="flex items-center gap-2.5 tabular-nums">
                        <Phone className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                        <a href="tel:+96897643424" className="font-medium hover:text-[#008CE6] transition-colors">
                          +968 9764 3424
                        </a>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                        <a
                          href="mailto:service@pooltechoman.com"
                          className="font-medium hover:text-[#008CE6] transition-colors"
                        >
                          service@pooltechoman.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* India Hub */}
            <Reveal delay={0.12}>
              <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/60 shadow-lg shadow-sky-950/5">
                <div className="h-full rounded-[15px] bg-white/95 backdrop-blur-sm p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <img
                        src="./assets/aistudio/flag_1_6ce00f70.webp"
                        alt="India"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          India Operations
                        </h3>
                        <p className="text-xs font-medium text-[#008CE6]">
                          Swimsolve PoolTech International LLP
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 text-sm text-slate-700">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#008CE6] shrink-0 mt-1" aria-hidden="true" />
                        <span>
                          CC 54/2593-5 Bose Nagar, Kadavanthra, Kochi, Kerala - 682020
                        </span>
                      </p>
                      <p className="flex items-center gap-2.5 tabular-nums">
                        <Phone className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                        <a href="tel:+919778164809" className="font-medium hover:text-[#008CE6] transition-colors">
                          +91 977 816 4809
                        </a>
                      </p>
                      <p className="text-xs text-slate-600 pt-1 leading-relaxed">
                        <span className="font-semibold text-slate-800">Active Kerala Service Network:</span>{' '}
                        {KERALA_COVERAGE.join(' · ')} &amp; projects across India.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Closing CTA Strip */}
          <Reveal delay={0.16} className="mt-12 text-center">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#005A9C] text-balance">
              Ready to Bring Your Pool Concept to Life?
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-700 max-w-xl mx-auto">
              Speak directly with our Oman or India engineering teams for drawings, turnkey construction, or pool equipment supply.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onStartConsultation('Pool Project Consultation (About Us)')}
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-medium shadow-md shadow-sky-500/20 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-[#38A9F0] bg-white/95 hover:bg-sky-50 text-[#008CE6] text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
              >
                See Our Completed Work
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

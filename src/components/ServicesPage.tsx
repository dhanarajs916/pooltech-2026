import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  Wrench,
  HardHat,
  ShieldCheck,
  Waves,
  Droplets,
  Lightbulb,
  Sparkles,
  CalendarClock,
  Settings,
  PhoneCall,
} from 'lucide-react';
import Reveal from './Reveal';
import LazyImage from './LazyImage';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onExploreWork: () => void;
  onRequestConsultation: (topic?: string, serviceCategory?: string) => void;
}

const CORE_SERVICES = [
  {
    number: '01',
    title: 'Structural Design & Drawings',
    summary:
      'Engineered RCC pool shell drawings and 3D concept visualizations designed around your terrain, architecture, and long-term structural integrity.',
    deliverables: [
      '3D concept views & architectural pool profiling',
      'Detailed RCC shell & reinforcement blueprints',
      'Waterproofing layers & structural load detailing',
    ],
    icon: Compass,
    spanClass: 'lg:col-span-2',
  },
  {
    number: '02',
    title: 'Electro-Mechanical Drawings',
    summary:
      'Complete hydraulic and MEP technical drawings ensuring silent circulation, balanced flow rates, and safe underwater electrical routing.',
    deliverables: [
      'Hydraulic piping & surge-tank sizing layouts',
      'Filtration plant-room & pump-room schematics',
      'Underwater LED lighting & chemical dosing plans',
    ],
    icon: Cpu,
    spanClass: 'lg:col-span-2',
  },
  {
    number: '03',
    title: 'Installation Guidance',
    summary:
      'Step-by-step on-site engineering guidance so civil teams and technicians install every fitting, pipe, and circulation unit to exact specifications.',
    deliverables: [
      'On-site technical supervision at key milestones',
      'Equipment alignment for filters, pumps & skimmers',
      'Line pressure testing & commissioning checklists',
    ],
    icon: Wrench,
    spanClass: 'lg:col-span-2',
  },
  {
    number: '04',
    title: 'Complete Pool Construction & Technical Support',
    summary:
      'End-to-end pool execution from excavation and civil works to waterproofing, mosaic tiling, and full engineering oversight for residential villas, rooftops, and resorts.',
    deliverables: [
      'Turnkey excavation, gunite/RCC shell, waterproofing & tiling',
      'Overflow channel, skimmer & infinity-edge engineering',
      'Direct coordination with all leading pool equipment under one roof',
    ],
    icon: HardHat,
    spanClass: 'lg:col-span-3',
  },
  {
    number: '05',
    title: 'After-Sales Service & Warranty Support',
    summary:
      'Dependable post-handover care backed by genuine equipment warranties, scheduled water-quality visits, and prompt technical troubleshooting across Oman and India.',
    deliverables: [
      'Genuine manufacturer & installation warranty support',
      'Weekly, fortnightly, monthly & holiday maintenance plans',
      'Sand filter media changes, chemical balancing & repair visits',
    ],
    icon: ShieldCheck,
    spanClass: 'lg:col-span-3',
  },
] as const;

const POOL_TYPES = [
  {
    title: 'Villa & Courtyard Pools',
    description:
      'Private residential swimming pools crafted to blend seamlessly with gardens, sun decks, and living spaces.',
    image: './assets/aistudio/IMG-20261208-WA0537_6a4f6347.webp',
    imageAlt: 'Modern villa swimming pool with living-room access and curved stainless waterfall blade',
  },
  {
    title: 'Hillside & Infinity Pools',
    description:
      'Elevated infinity-edge and rooftop pools engineered for panoramic views, wind-tolerant overflow, and heating.',
    image: './assets/aistudio/IMG-20261208-WA0535_831c7ce7.webp',
    imageAlt: 'Misty forest-edge infinity pool with built-in water-lily planters and stone terrace',
  },
  {
    title: 'Hospitality & Resort Pools',
    description:
      'High-capacity coastal and resort pools designed for continuous guest use and crystal-clear water turnover.',
    image: './assets/aistudio/IMG-20261209-WA0235_90d6eb55.webp',
    imageAlt: 'Beachfront sunset resort swimming pool with dark stone coping and coastal horizon',
  },
  {
    title: 'Indoor, Waterfall & Wellness',
    description:
      'Climate-controlled indoor lap pools, sheer-descent water walls, hydrotherapy spas, saunas, and steam rooms.',
    image: './assets/aistudio/IMG-20261208-WA0542_cbb768a4.webp',
    imageAlt: 'Luxury indoor marble swimming pool with twin recessed waterfall blades and ambient lighting',
  },
] as const;

const EQUIPMENT_GROUPS = [
  {
    title: 'Filtration & Circulation',
    items: 'High-rate sand filters, circulation & variable-speed pumps, multiport valves, and plant-room control panels.',
    icon: Waves,
  },
  {
    title: 'UV & Salt Sanitization',
    items: 'UV water sterilizers, salt chlorinators, automatic pH/chlorine dosing pumps, and test kits.',
    icon: Droplets,
  },
  {
    title: 'LED Lighting & Hardware',
    items: 'Underwater RGB/white LED lights, SS-316 ladders, waterfall spouts, skimmers, main drains & overflow gratings.',
    icon: Lightbulb,
  },
  {
    title: 'Spa, Sauna & Pool Care',
    items: 'Spa jets, sauna heaters, steam generators, vacuum heads, leaf skimmers, brushes & swimming pool chemicals.',
    icon: Sparkles,
  },
] as const;

const MAINTENANCE_TIERS = [
  {
    title: 'Scheduled Maintenance Visits',
    description:
      'Flexible weekly, fortnightly, monthly, or holiday visit plans to keep water clarity and sanitizer balance effortless.',
    icon: CalendarClock,
  },
  {
    title: 'Plant & Filter Servicing',
    description:
      'Sand filter media changes, pump refurbishment, seal checks, and mechanical plant inspections for peak hydraulic output.',
    icon: Settings,
  },
  {
    title: 'Call-Out & Repair Support',
    description:
      'Responsive emergency call-out visits, leak inspection, resurfacing, and tile or lighting upgrades whenever needed.',
    icon: PhoneCall,
  },
] as const;

export default function ServicesPage({
  onNavigateHome,
  onExploreWork,
  onRequestConsultation,
}: ServicesPageProps) {
  return (
    <div className="bg-white text-slate-800">
      {/* Compact Poolside Hero Banner */}
      <section
        id="services-hero"
        className="relative min-h-[430px] sm:min-h-[490px] flex flex-col justify-end pt-28 pb-20 sm:pb-24 overflow-hidden bg-sky-950"
      >
        <img
          src="./assets/aistudio/IMG-20261208-WA0542_cbb768a4.webp"
          alt="Luxury indoor marble lap pool with twin recessed waterfalls engineered by PoolTech International"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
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
              <span className="text-white">Services</span>
            </nav>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight max-w-3xl text-balance">
              Complete Pool Engineering, Construction &amp; Technical Support
            </h1>
            <p className="mt-4 text-sm sm:text-base text-sky-50/90 leading-relaxed max-w-2xl">
              From structural and electro-mechanical drawings to full turnkey construction, leading pool equipment supply, and warranty-backed maintenance across Oman and India.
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

      {/* Section 1: 5 Core Technical Services (Flush 3-over-2 Grid) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
            Our Support &amp; Services
          </p>
          <h2 className="mt-2 heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
            Five Pillars of Pool Engineering
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            Whether you need specialist drawings, on-site guidance, full turnkey construction, or ongoing care, our engineers deliver every stage with clarity.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.number} delay={idx * 0.05} className={`h-full ${service.spanClass}`}>
                <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-sky-100 shadow-sm hover:shadow-lg hover:shadow-sky-950/5 transition-shadow duration-200">
                  <div className="h-full rounded-[15px] bg-white p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-display text-4xl font-bold tabular-nums leading-none bg-gradient-to-b from-[#0075EB] via-[#1C98EE] to-[#B8E3FC] bg-clip-text text-transparent">
                          {service.number}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-[#008CE6] inline-flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-slate-900 leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {service.summary}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-sky-100/80 space-y-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700">
                            <CheckCircle2
                              className="w-4 h-4 text-[#008CE6] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => onRequestConsultation(service.title, service.title)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#008CE6] hover:text-[#005A9C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6] rounded-sm"
                      >
                        <span>Request This Service</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Section 2: Pool & Wellness Categories (Soft Sky Wave Wash) */}
      <section className="relative bg-gradient-to-b from-[#F2F9FF] via-[#E5F4FF] to-[#F2F9FF] py-16 sm:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              What We Build
            </p>
            <h2 className="mt-2 heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              Tailored for Every Setting
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              From intimate villa courtyards to misty hillside resorts and home wellness complexes, every pool is custom-engineered for its environment.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {POOL_TYPES.map((pool, idx) => (
              <Reveal key={pool.title} delay={idx * 0.06} className="h-full">
                <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/70 via-[#8FD3FA]/30 to-white/60 shadow-sm">
                  <div className="h-full rounded-[15px] bg-white overflow-hidden flex flex-col">
                    <div className="h-44 overflow-hidden bg-sky-100">
                      <LazyImage
                        src={pool.image}
                        alt={pool.imageAlt}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {pool.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                          {pool.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onRequestConsultation(
                            pool.title,
                            'Complete Pool Construction & Technical Support'
                          )
                        }
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#008CE6] hover:text-[#005A9C] transition-colors cursor-pointer self-start focus-visible:outline-2 focus-visible:outline-[#008CE6] rounded-sm"
                      >
                        <span>Inquire About This Pool</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Swimming Pool Equipment & Materials Under One Roof */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              Equipment &amp; Materials
            </p>
            <h2 className="mt-2 heading-what-we-offer text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              All Pool Equipment Under One Roof
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              We supply a complete range of swimming pool equipment and materials from all leading brands at competitive dealer prices—paired with expert sizing advice so every component matches your pool&apos;s exact hydraulic load.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                <span>All leading brands available at dealer prices</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                <span>Complete filtration, lighting, plumbing &amp; chemical stock</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                <span>Backed by installation guidance &amp; genuine warranties</span>
              </li>
            </ul>
            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  onRequestConsultation(
                    'Pool Equipment & Materials Supply',
                    'Pool Equipment & Materials Supply'
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-medium shadow-md shadow-sky-500/20 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
              >
                <span>Request Equipment Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EQUIPMENT_GROUPS.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.title}
                    className="rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/65 via-[#8FD3FA]/30 to-sky-100 hover:shadow-md transition-shadow"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onRequestConsultation(
                          `${group.title} Equipment Quote`,
                          'Pool Equipment & Materials Supply'
                        )
                      }
                      className="w-full h-full text-left rounded-[15px] bg-white p-6 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-[#008CE6] inline-flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                          {group.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                          {group.items}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#008CE6]">
                        <span>Request Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Scheduled Maintenance & Seamless Closing CTA Over Sky-Blue Backdrop */}
      <section className="relative bg-gradient-to-b from-white via-[#EAF6FF] to-[#D6EEFF] pt-8 pb-28 sm:pt-10 sm:pb-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              Long-Term Pool Care
            </p>
            <h2 className="mt-2 heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              Dedicated Maintenance &amp; Support
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {MAINTENANCE_TIERS.map((tier, idx) => {
              const Icon = tier.icon;
              return (
                <Reveal key={tier.title} delay={idx * 0.06} className="h-full">
                  <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/60 shadow-md shadow-sky-950/5 hover:shadow-lg transition-shadow">
                    <button
                      type="button"
                      onClick={() =>
                        onRequestConsultation(
                          tier.title,
                          'After-Sales Service & Warranty Support'
                        )
                      }
                      className="w-full h-full text-left rounded-[15px] bg-white/95 backdrop-blur-sm p-6 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-[#008CE6] inline-flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                          {tier.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
                          {tier.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#008CE6]">
                        <span>Request Support</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Closing CTA Strip */}
          <Reveal delay={0.14} className="mt-12 text-center">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#005A9C] text-balance">
              Need Engineering Drawings, Construction, or Pool Equipment?
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-700 max-w-xl mx-auto">
              Share your site details or equipment requirements and our Oman or India technical team will respond promptly.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onRequestConsultation('Pool Engineering & Services Consultation', '')}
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

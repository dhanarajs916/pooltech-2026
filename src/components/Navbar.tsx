import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/pooltechData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function BrandLogo({
  className = 'h-10 sm:h-11 w-auto',
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  return (
    <img
      src={
        variant === 'dark'
          ? './assets/pooltech/logo_horizontal_dark.webp'
          : './assets/pooltech/logo_horizontal.webp'
      }
      alt="Swimsolve PoolTech International LLP"
      referrerPolicy="no-referrer"
      className={`${className} object-contain shrink-0`}
    />
  );
}

const REGION_CONTACT = {
  oman: {
    label: "Let's Talk (Oman)",
    phone: '+968 9764 3424',
    href: 'tel:+96897643424',
  },
  india: {
    label: "Let's Talk (India)",
    phone: '+91 977 816 4809',
    href: 'tel:+919778164809',
  },
} as const;

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [region, setRegion] = useState<'oman' | 'india'>('oman');
  const [pauseRegionCycle, setPauseRegionCycle] = useState(false);

  useEffect(() => {
    if (pauseRegionCycle) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setRegion((prev) => (prev === 'oman' ? 'india' : 'oman'));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [pauseRegionCycle, region]);

  useEffect(() => {
    const updateHeaderTone = () => {
      const heroEl =
        document.getElementById('home') ??
        document.getElementById('about-hero') ??
        document.getElementById('gallery-hero') ??
        document.getElementById('services-hero') ??
        document.getElementById('contact-hero');
      if (heroEl) {
        setPastHero(heroEl.getBoundingClientRect().bottom <= 84);
      } else {
        setPastHero(window.scrollY > 420);
      }
    };
    updateHeaderTone();
    window.addEventListener('scroll', updateHeaderTone, { passive: true });
    window.addEventListener('resize', updateHeaderTone, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeaderTone);
      window.removeEventListener('resize', updateHeaderTone);
    };
  }, [activeSection]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  const activeContact = REGION_CONTACT[region];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        pastHero
          ? 'bg-white/90 backdrop-blur-md border-b border-sky-100 shadow-sm'
          : 'bg-gradient-to-b from-black/90 via-black/55 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official PoolTech International Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-md shrink-0"
          aria-label="PoolTech International Home"
        >
          <BrandLogo
            className="h-10 sm:h-11 w-auto"
            variant={pastHero ? 'light' : 'dark'}
          />
        </a>

        {/* Zone 2: Center Pill Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center gap-1 rounded-full p-1 transition-colors duration-200 ${
            pastHero
              ? 'bg-sky-50/90 border border-sky-200/80'
              : 'bg-white/10 backdrop-blur-md border border-white/15'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  isActive
                    ? 'bg-[#008CE6] text-white font-semibold shadow-sm'
                    : pastHero
                      ? 'text-slate-700 hover:text-[#008CE6] hover:bg-white font-medium'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Flags + Let's Talk Section & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="hidden sm:flex items-center gap-2.5"
            onMouseEnter={() => setPauseRegionCycle(true)}
            onMouseLeave={() => setPauseRegionCycle(false)}
            onFocus={() => setPauseRegionCycle(true)}
            onBlur={() => setPauseRegionCycle(false)}
          >
            {/* Overlapping Country Switch Flags (Smooth orbital glide: active front-right at 100%, inactive behind-left dimmed) */}
            <div
              className="relative w-[54px] h-8 shrink-0"
              role="group"
              aria-label="Select regional contact"
            >
              <motion.button
                type="button"
                onClick={() => setRegion('india')}
                aria-label="Switch to India contact (+91 977 816 4809)"
                aria-pressed={region === 'india'}
                initial={false}
                animate={{
                  x: region === 'india' ? 22 : 0,
                  scale: region === 'india' ? 1 : 0.94,
                  opacity: region === 'india' ? 1 : 0.72,
                  filter: region === 'india' ? 'brightness(1)' : 'brightness(0.58)',
                  zIndex: region === 'india' ? 20 : 10,
                }}
                whileHover={
                  region === 'india'
                    ? undefined
                    : { opacity: 0.92, filter: 'brightness(0.78)' }
                }
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 top-0 w-8 h-8 rounded-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <img
                  src="./assets/aistudio/flag_1_6ce00f70.webp"
                  alt="India"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => setRegion('oman')}
                aria-label="Switch to Oman contact (+968 9764 3424)"
                aria-pressed={region === 'oman'}
                initial={false}
                animate={{
                  x: region === 'oman' ? 22 : 0,
                  scale: region === 'oman' ? 1 : 0.94,
                  opacity: region === 'oman' ? 1 : 0.72,
                  filter: region === 'oman' ? 'brightness(1)' : 'brightness(0.58)',
                  zIndex: region === 'oman' ? 20 : 10,
                }}
                whileHover={
                  region === 'oman'
                    ? undefined
                    : { opacity: 0.92, filter: 'brightness(0.78)' }
                }
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 top-0 w-8 h-8 rounded-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <img
                  src="./assets/aistudio/oman_1_b6f21816.webp"
                  alt="Oman"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </motion.button>
            </div>

            {/* Clean Stacked Let's Talk Text (Fixed width + smooth vertical glide) */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="relative w-[138px] h-[34px] overflow-hidden shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-sm"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={region}
                  initial={{ opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -7 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex flex-col justify-center text-left leading-tight whitespace-nowrap"
                >
                  <span
                    className={`text-[11px] font-normal transition-colors ${
                      pastHero
                        ? 'text-slate-500 group-hover:text-[#008CE6]'
                        : 'text-white/90 group-hover:text-sky-200'
                    }`}
                  >
                    {activeContact.label}
                  </span>
                  <span
                    className={`text-sm font-bold tabular-nums tracking-tight transition-colors ${
                      pastHero
                        ? 'text-slate-900 group-hover:text-[#008CE6]'
                        : 'text-white group-hover:text-sky-300'
                    }`}
                  >
                    {activeContact.phone}
                  </span>
                </motion.span>
              </AnimatePresence>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
              pastHero
                ? 'text-slate-800 hover:bg-sky-50'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className={`lg:hidden backdrop-blur-md border-t px-4 py-4 ${
            pastHero
              ? 'bg-white/95 border-sky-100'
              : 'bg-slate-950/95 border-white/10'
          }`}
        >
          <div className="grid grid-cols-1 gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`px-4 py-3 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#008CE6] text-white'
                      : pastHero
                        ? 'text-slate-700 hover:bg-sky-50 hover:text-[#008CE6]'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div
              className={`mt-3 pt-3 border-t flex items-center justify-between gap-3 px-2 ${
                pastHero ? 'border-sky-100' : 'border-white/10'
              }`}
            >
              <div className="relative w-[48px] h-7 shrink-0">
                <motion.button
                  type="button"
                  onClick={() => setRegion('india')}
                  aria-label="Select India phone number"
                  initial={false}
                  animate={{
                    x: region === 'india' ? 20 : 0,
                    opacity: region === 'india' ? 1 : 0.72,
                    filter: region === 'india' ? 'brightness(1)' : 'brightness(0.58)',
                    zIndex: region === 'india' ? 20 : 10,
                  }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0 w-7 h-7 rounded-full overflow-hidden cursor-pointer"
                >
                  <img
                    src="./assets/aistudio/flag_1_6ce00f70.webp"
                    alt="India"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => setRegion('oman')}
                  aria-label="Select Oman phone number"
                  initial={false}
                  animate={{
                    x: region === 'oman' ? 20 : 0,
                    opacity: region === 'oman' ? 1 : 0.72,
                    filter: region === 'oman' ? 'brightness(1)' : 'brightness(0.58)',
                    zIndex: region === 'oman' ? 20 : 10,
                  }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0 w-7 h-7 rounded-full overflow-hidden cursor-pointer"
                >
                  <img
                    src="./assets/aistudio/oman_1_b6f21816.webp"
                    alt="Oman"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              </div>
              <a
                href={activeContact.href}
                className={`relative w-[144px] h-[34px] overflow-hidden text-right ${pastHero ? 'text-slate-900' : 'text-white'}`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={region}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex flex-col justify-center text-right"
                  >
                    <span className={`block text-[11px] ${pastHero ? 'text-slate-500' : 'text-sky-200'}`}>
                      {activeContact.label}
                    </span>
                    <span className="block text-sm font-bold tabular-nums">{activeContact.phone}</span>
                  </motion.span>
                </AnimatePresence>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Droplets,
} from 'lucide-react';
import Reveal from './Reveal';
import LazyImage from './LazyImage';
import PoolWaterRipple from './PoolWaterRipple';

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
}

interface GalleryManifest {
  categories?: string[];
  items: GalleryPhotoItem[];
}

interface GalleryPageProps {
  onNavigateHome: () => void;
  onRequestConsultation: (topic?: string) => void;
}

const FALLBACK_GALLERY: GalleryPhotoItem[] = [
  {
    id: 'mountain-edge-infinity',
    title: 'Mountain-Edge Infinity Pool',
    category: 'Infinity & View',
    image: './assets/aistudio/IMG-20261208-WA0538_a16cb7ce.webp',
    alt: 'Panoramic hilltop infinity swimming pool overlooking green mountain ridges with timber sun deck',
  },
  {
    id: 'sunset-ridge-infinity',
    title: 'Sunset Ridge Infinity Pool',
    category: 'Infinity & View',
    image: './assets/aistudio/IMG-20261208-WA0539_214b3c77.webp',
    alt: 'Hilltop infinity pool at sunset with warm perimeter LED strip lighting and stone terrace',
  },
  {
    id: 'indoor-marble-waterfall',
    title: 'Indoor Marble Waterfall Lap Pool',
    category: 'Indoor & Waterfall',
    image: './assets/aistudio/IMG-20261208-WA0542_cbb768a4.webp',
    alt: 'Luxury indoor marble-clad swimming pool with twin recessed waterfall blades and ambient lighting',
  },
  {
    id: 'palm-courtyard-villa',
    title: 'Palm Courtyard Luxury Villa Pool',
    category: 'Villa & Courtyard',
    image: './assets/aistudio/IMG-20261208-WA0543_842e6375.webp',
    alt: 'White architectural villa swimming pool with turquoise mosaic steps, timber deck, and date palms',
  },
];

export default function GalleryPage({
  onNavigateHome,
  onRequestConsultation,
}: GalleryPageProps) {
  const [items, setItems] = useState<GalleryPhotoItem[]>(FALLBACK_GALLERY);
  const [categories, setCategories] = useState<string[]>([
    'Infinity & View',
    'Villa & Courtyard',
    'Indoor & Waterfall',
    'Heritage & Resort',
  ]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let cancelled = false;
    fetch('./gallery/gallery.json', { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load gallery manifest');
        return res.json() as Promise<GalleryManifest>;
      })
      .then((data) => {
        if (cancelled || !Array.isArray(data.items) || data.items.length === 0) return;
        const normalized = data.items.map((item) => ({
          ...item,
          image: item.image.startsWith('/') ? `.${item.image}` : item.image,
        }));
        setItems(normalized);
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(data.categories);
        } else {
          const derived = Array.from(new Set(normalized.map((item) => item.category)));
          setCategories(derived);
        }
      })
      .catch(() => {
        // Fallback items already populated
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const activePhoto =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      } else if (e.key === 'ArrowRight') {
        showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, showPrev, showNext]);

  return (
    <div className="bg-white text-slate-800">
      {/* Compact Poolside Hero Banner */}
      <section
        id="gallery-hero"
        className="relative min-h-[410px] sm:min-h-[470px] flex flex-col justify-end pt-28 pb-20 sm:pb-24 overflow-hidden bg-sky-950"
      >
        <img
          src="./assets/aistudio/IMG-20261208-WA0538_a16cb7ce.webp"
          alt="Panoramic mountain-edge infinity pool constructed by PoolTech International"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/85 via-sky-950/50 to-sky-950/80 pointer-events-none"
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
              <span className="text-white">Gallery</span>
            </nav>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight max-w-3xl text-balance">
              Constructed Pools &amp; Aquatic Portfolio
            </h1>
            <p className="mt-4 text-sm sm:text-base text-sky-50/90 leading-relaxed max-w-2xl">
              Explore completed infinity pools, private villa courtyards, indoor waterfall lap pools, and resort aquatic spaces engineered by PoolTech International.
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

      {/* Filter Bar + Responsive Portfolio Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              Our Work
            </p>
            <h2 className="mt-1.5 heading-what-we-offer text-3xl sm:text-4xl tracking-tight text-balance inline-block">
              Project Gallery
            </h2>
          </div>

          {/* Clean Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by pool style"
            className="flex flex-wrap items-center gap-2"
          >
            {['All', ...categories].map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6] ${
                    active
                      ? 'bg-gradient-to-r from-[#007DF2] to-[#0099EB] text-white shadow-sm'
                      : 'bg-sky-50/80 hover:bg-sky-100/80 text-slate-700 border border-sky-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Responsive 3-Column Photo Grid */}
        <motion.div
          layout
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group w-full text-left rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/65 via-[#8FD3FA]/30 to-sky-100 shadow-sm hover:shadow-xl hover:shadow-sky-950/10 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
                >
                  <div className="rounded-[15px] bg-white overflow-hidden">
                    <PoolWaterRipple className="aspect-[16/10] w-full overflow-hidden bg-sky-100">
                      {!imgErrors[item.id] ? (
                        <LazyImage
                          src={item.image}
                          alt={item.alt}
                          wrapperClassName="w-full h-full"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-500 to-sky-700 text-white p-6">
                          <Droplets className="w-7 h-7 mb-2 text-sky-100" aria-hidden="true" />
                          <span className="text-xs font-medium">{item.title}</span>
                        </div>
                      )}

                      {/* Subtle Hover Expand Cue */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 z-10 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors duration-200 flex items-end justify-end p-3"
                      >
                        <span className="w-9 h-9 rounded-full bg-white/90 text-[#005A9C] inline-flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-md">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>
                    </PoolWaterRipple>

                    <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-[15px] font-semibold text-slate-900 truncate">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#008CE6]">
                          {item.category}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Closing CTA Band Flowing Seamlessly Into Footer */}
      <section className="relative bg-gradient-to-b from-white via-[#EAF6FF] to-[#D6EEFF] pt-8 pb-28 sm:pt-10 sm:pb-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <Reveal className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
            From Vision to Reality
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#005A9C] text-balance">
            Have a Pool Design in Mind?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-700 max-w-xl mx-auto">
            Share your plot dimensions or architectural concept and our engineering team in Oman or India will guide you from 3D concept to completion.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => onRequestConsultation('Custom Pool Build (From Gallery)')}
              className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-medium shadow-md shadow-sky-500/20 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
            >
              <span>Request a Similar Pool</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80"
            >
              {/* Lightbox Image Stage */}
              <div className="relative bg-slate-950 aspect-[16/10] max-h-[72vh] w-full flex items-center justify-center overflow-hidden">
                <LazyImage
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  loading="eager"
                  wrapperClassName="w-full h-full"
                  placeholderClassName="opacity-20"
                  className="w-full h-full object-contain"
                />

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo viewer"
                  className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Prev / Next Controls */}
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/65 hover:bg-slate-950 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/65 hover:bg-slate-950 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Footer Bar */}
              <div className="px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#008CE6]">
                    <span>{activePhoto.category}</span>
                    <span aria-hidden="true" className="text-slate-300">&bull;</span>
                    <span className="tabular-nums text-slate-500">
                      {lightboxIndex + 1} / {filteredItems.length}
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                    {activePhoto.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const title = activePhoto.title;
                    setLightboxIndex(null);
                    onRequestConsultation(`Similar pool to "${title}"`);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-medium transition-all whitespace-nowrap cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
                >
                  <span>Request a Similar Pool</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

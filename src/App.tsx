import {
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
  lazy,
  Suspense,
} from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrollControls from './components/ScrollControls';

const AboutPage = lazy(() => import('./components/AboutPage'));
const GalleryPage = lazy(() => import('./components/GalleryPage'));
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));

type PageView = 'home' | 'about' | 'gallery' | 'services' | 'contact';

const PAGE_SEO: Record<
  PageView,
  { title: string; description: string; image: string }
> = {
  home: {
    title: 'PoolTech International | Swimming Pool Construction & Design',
    description:
      'Custom swimming pool design, structural & MEP drawings, construction, equipment supply, and maintenance across Oman and India. Request a quote today.',
    image: './assets/pooltech/hero_swimmer.webp',
  },
  about: {
    title: 'About Us | PoolTech International Pool Engineers Since 2010',
    description:
      'Established in December 2010, PoolTech International designs, constructs, and maintains luxury residential and resort pools across Oman, the Middle East, and India.',
    image: './assets/aistudio/IMG-20261208-WA0539_214b3c77.webp',
  },
  gallery: {
    title: 'Completed Pool Gallery | PoolTech International Projects',
    description:
      'Browse infinity pools, villa courtyard pools, indoor marble waterfall pools, and resort pool installations completed by PoolTech International in Oman and India.',
    image: './assets/aistudio/IMG-20261208-WA0538_a16cb7ce.webp',
  },
  services: {
    title: 'Pool Engineering, Construction & Equipment | PoolTech',
    description:
      'Explore structural & MEP pool drawings, installation guidance, turnkey construction, dealer-price pool equipment supply, and warranty-backed maintenance plans.',
    image: './assets/aistudio/IMG-20261208-WA0542_cbb768a4.webp',
  },
  contact: {
    title: 'Contact PoolTech International | Oman & India Offices',
    description:
      'Contact our swimming pool engineering teams in Muscat, Oman (+968 9764 3424) and Kochi, India (+91 977 816 4809) for drawings, quotes, or site visits.',
    image: './assets/aistudio/IMG-20261208-WA0547_e168654d.webp',
  },
};

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

interface ContactPreset {
  subject?: string;
  service?: string;
  scrollToForm?: boolean;
  key: number;
}

const getInitialPage = (): PageView => {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'about' || hash === 'gallery' || hash === 'services' || hash === 'contact') {
    return hash;
  }
  return 'home';
};

export default function App() {
  const [page, setPage] = useState<PageView>(getInitialPage);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'about' || hash === 'gallery' || hash === 'services' || hash === 'contact') {
        setPage(hash);
      } else {
        setPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  const [contactPreset, setContactPreset] = useState<ContactPreset>({ key: 0 });
  const pendingSectionRef = useRef<string | null>(null);
  const skipTopResetRef = useRef(false);

  useLayoutEffect(() => {
    if (skipTopResetRef.current) {
      skipTopResetRef.current = false;
      return;
    }
    if (page === 'home' && pendingSectionRef.current && pendingSectionRef.current !== 'home') {
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [page]);

  useEffect(() => {
    const seo = PAGE_SEO[page];
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteImage = `${window.location.origin}${seo.image}`;

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', absoluteImage);
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', absoluteImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [page]);

  const navigateTo = useCallback(
    (href: string) => {
      const id = href.replace('#', '');

      if (id === 'about' || id === 'gallery' || id === 'services' || id === 'contact') {
        if (id === 'contact') {
          setContactPreset((prev) => ({
            ...prev,
            scrollToForm: false,
          }));
        }
        if (window.location.hash !== `#${id}`) {
          window.history.pushState(null, '', `#${id}`);
        }
        if (page === id) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          setPage(id);
        }
        return;
      }

      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      if (page !== 'home') {
        pendingSectionRef.current = id;
        setPage('home');
        return;
      }

      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [page]
  );

  useEffect(() => {
    if (page !== 'home' || !pendingSectionRef.current) return;
    const targetId = pendingSectionRef.current;
    pendingSectionRef.current = null;

    const frame = window.requestAnimationFrame(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [page]);

  const handleConsultClick = useCallback((topic?: string, serviceCategory?: string) => {
    skipTopResetRef.current = true;
    setContactPreset((prev) => ({
      subject: topic,
      service: serviceCategory ?? '',
      scrollToForm: true,
      key: prev.key + 1,
    }));
    if (window.location.hash !== '#contact') {
      window.history.pushState(null, '', '#contact');
    }
    setPage('contact');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-800">
        <ScrollControls />
        <Navbar activeSection={page} onNavigate={navigateTo} />
        <main className="flex-1">
          {page === 'about' ? (
            <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-busy="true" />}>
              <AboutPage
                onNavigateHome={() => navigateTo('#home')}
                onExploreWork={() => navigateTo('#gallery')}
                onStartConsultation={(topic) => handleConsultClick(topic)}
              />
            </Suspense>
          ) : page === 'gallery' ? (
            <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-busy="true" />}>
              <GalleryPage
                onNavigateHome={() => navigateTo('#home')}
                onRequestConsultation={(topic) =>
                  handleConsultClick(topic, 'Complete Pool Construction & Technical Support')
                }
              />
            </Suspense>
          ) : page === 'services' ? (
            <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-busy="true" />}>
              <ServicesPage
                onNavigateHome={() => navigateTo('#home')}
                onExploreWork={() => navigateTo('#gallery')}
                onRequestConsultation={(topic, serviceCategory) =>
                  handleConsultClick(topic, serviceCategory)
                }
              />
            </Suspense>
          ) : page === 'contact' ? (
            <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-busy="true" />}>
              <ContactPage
                prefilledSubject={contactPreset.subject}
                prefilledService={contactPreset.service}
                scrollToForm={contactPreset.scrollToForm}
                selectionKey={contactPreset.key}
                onNavigateHome={() => navigateTo('#home')}
              />
            </Suspense>
          ) : (
            <>
              <HeroSection
                onExploreClick={() => navigateTo('#gallery')}
                onConsultClick={() => handleConsultClick('New Pool Consultation')}
              />
              <ServicesSection
                onExploreAbout={() => navigateTo('#about')}
                onExploreServices={() => navigateTo('#services')}
              />
              <ProjectsSection
                onRequestSimilar={(projectName) =>
                  handleConsultClick(
                    `Similar project to ${projectName}`,
                    'Complete Pool Construction & Technical Support'
                  )
                }
                onExploreMore={() => navigateTo('#gallery')}
              />
              <TestimonialsSection />
              <ContactSection onOpenContactPage={() => navigateTo('#contact')} />
            </>
          )}
        </main>
        <Footer onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}

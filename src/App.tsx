import { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import AboutPage from './components/AboutPage';
import GalleryPage from './components/GalleryPage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import ScrollControls from './components/ScrollControls';

type PageView = 'home' | 'about' | 'gallery' | 'services' | 'contact';

interface ContactPreset {
  subject?: string;
  service?: string;
  scrollToForm?: boolean;
  key: number;
}

export default function App() {
  const [page, setPage] = useState<PageView>('home');
  const [contactPreset, setContactPreset] = useState<ContactPreset>({ key: 0 });
  const pendingSectionRef = useRef<string | null>(null);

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
        setPage(id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
    setContactPreset((prev) => ({
      subject: topic,
      service: serviceCategory ?? '',
      scrollToForm: true,
      key: prev.key + 1,
    }));
    setPage('contact');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-800">
        <ScrollControls />
        <Navbar activeSection={page} onNavigate={navigateTo} />
        <main className="flex-1">
          {page === 'about' ? (
            <AboutPage
              onNavigateHome={() => navigateTo('#home')}
              onExploreWork={() => navigateTo('#gallery')}
              onStartConsultation={(topic) => handleConsultClick(topic)}
            />
          ) : page === 'gallery' ? (
            <GalleryPage
              onNavigateHome={() => navigateTo('#home')}
              onRequestConsultation={(topic) =>
                handleConsultClick(topic, 'Complete Pool Construction & Technical Support')
              }
            />
          ) : page === 'services' ? (
            <ServicesPage
              onNavigateHome={() => navigateTo('#home')}
              onExploreWork={() => navigateTo('#gallery')}
              onRequestConsultation={(topic, serviceCategory) =>
                handleConsultClick(topic, serviceCategory)
              }
            />
          ) : page === 'contact' ? (
            <ContactPage
              prefilledSubject={contactPreset.subject}
              prefilledService={contactPreset.service}
              scrollToForm={contactPreset.scrollToForm}
              selectionKey={contactPreset.key}
              onNavigateHome={() => navigateTo('#home')}
            />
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

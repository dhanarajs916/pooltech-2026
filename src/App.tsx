import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrollControls from './components/ScrollControls';

const SECTION_IDS = ['home', 'about', 'services', 'gallery', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);

  const navigateTo = useCallback((href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  const handleConsultClick = useCallback(
    (topic?: string) => {
      if (topic) {
        setContactSubject(topic);
      }
      navigateTo('#contact');
    },
    [navigateTo]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-800">
        <ScrollControls />
        <Navbar activeSection={activeSection} onNavigate={navigateTo} />
        <main className="flex-1">
          <HeroSection
            onExploreClick={() => navigateTo('#gallery')}
            onConsultClick={() => handleConsultClick('New Pool Consultation')}
          />
          <ServicesSection
            onExplorePools={() => navigateTo('#gallery')}
            onRequestConsultation={(topic) => handleConsultClick(topic)}
          />
          <ProjectsSection
            onRequestSimilar={(projectName) =>
              handleConsultClick(`Similar project to ${projectName}`)
            }
          />
          <TestimonialsSection />
          <ContactSection prefilledSubject={contactSubject} />
        </main>
        <Footer onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}

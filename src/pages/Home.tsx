import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Hero } from '../components/sections/Hero';
import { WorkersSection } from '../components/sections/WorkersSection';
import { HotelsSection } from '../components/sections/HotelsSection';
import { Services } from '../components/sections/Services';
import { HowItWorks } from '../components/sections/HowItWorks';
import { Testimonials } from '../components/sections/Testimonials';
import { Contact } from '../components/sections/Contact';
import { Marquee } from '../components/ui/Marquee';
import { scrollToAnchoredElement } from '../lib/scroll';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#terminos' || hash === '#terminos-y-condiciones') {
        navigate('/terminos');
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [navigate]);

  // Permite aterrizar suavemente en secciones (#workers, #hoteles, etc.) al navegar desde otra ruta
  useEffect(() => {
    const stateScrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
    const rawTarget = stateScrollTo || location.hash;
    if (!rawTarget || rawTarget === '#inicio') return;
    const lower = rawTarget.toLowerCase();
    if (lower === '#terminos' || lower === '#terminos-y-condiciones') return;

    const rafId = window.requestAnimationFrame(() => {
      scrollToAnchoredElement(rawTarget, { offset: -84 });
      if (stateScrollTo) {
        window.history.replaceState(null, '', rawTarget);
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [location.hash, location.state]);

  return (
    <main id="main-content" className="relative z-10">
      <Hero />
      <Marquee />
      <WorkersSection />
      <HotelsSection />
      <Services />
      <HowItWorks />
      <Testimonials />
      <Contact />
      <div id="terminos" className="sr-only" aria-hidden="true" />
    </main>
  );
};

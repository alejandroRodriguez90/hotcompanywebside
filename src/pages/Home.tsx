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
import { scrollToAnchoredElement, scrollToTop } from '../lib/scroll';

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

  // Permite aterrizar suavemente en secciones (#workers, #hoteles, etc.) al navegar
  // desde otra ruta. En una recarga NO se restaura el hash: siempre se arranca en #inicio.
  useEffect(() => {
    const stateScrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;

    if (!stateScrollTo) {
      const currentHash = window.location.hash.toLowerCase();
      if (currentHash === '#terminos' || currentHash === '#terminos-y-condiciones') return;

      const rafId = window.requestAnimationFrame(() => {
        scrollToTop({ immediate: true });
        if (window.location.hash && window.location.hash !== '#inicio') {
          window.history.replaceState(null, '', '#inicio');
        }
      });

      return () => window.cancelAnimationFrame(rafId);
    }

    const lower = stateScrollTo.toLowerCase();
    if (lower === '#terminos' || lower === '#terminos-y-condiciones') return;

    let innerRafId = 0;
    const outerRafId = window.requestAnimationFrame(() => {
      innerRafId = window.requestAnimationFrame(() => {
        if (lower === '#inicio') {
          scrollToTop({ immediate: true });
        } else {
          scrollToAnchoredElement(stateScrollTo, { offset: -84 });
        }
        window.history.replaceState(null, '', stateScrollTo);
      });
    });

    return () => {
      window.cancelAnimationFrame(outerRafId);
      if (innerRafId) window.cancelAnimationFrame(innerRafId);
    };
  }, [location.key, location.state]);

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

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../lib/constants';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToSectionAnchor } from '../../lib/scroll';
import { RegisterGlassCta } from '../ui/RegisterGlassCta';
import { useNavigateWithLoader } from '../../context/NavigationPreloaderContext';

// Garantiza que la animación de entrada "cometa -> botón" ocurra una sola vez por carga de página.
let hasPlayedEntrance = false;

interface NavbarProps {
  showRegisterCta?: boolean;
  loaderComplete?: boolean;
  /** Se activa al cerrar el video de bienvenida (o de inmediato en /registro). */
  introUnlocked?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  showRegisterCta = true,
  loaderComplete = false,
  introUnlocked = false,
}) => {
  const { goToRegister } = useNavigateWithLoader();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isAtTop } = useScrollDirection(12);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);
  const reducedMotion = useReducedMotion();
  const [entranceDone, setEntranceDone] = useState(() => hasPlayedEntrance || reducedMotion);

  useEffect(() => {
    if (loaderComplete && !showRegisterCta && !hasPlayedEntrance) {
      hasPlayedEntrance = true;
    }
  }, [loaderComplete, showRegisterCta]);

  useEffect(() => {
    let rafId = 0;

    const checkLightSection = () => {
      rafId = 0;
      const lightSections = document.querySelectorAll<HTMLElement>('[data-nav-theme="light"]');
      if (lightSections.length === 0) {
        setIsOverLight(false);
        return;
      }

      const probeY = 42;
      let overLight = false;
      lightSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top + 70 <= probeY && rect.bottom - 30 >= probeY) {
          overLight = true;
        }
      });

      setIsOverLight(overLight);
    };

    const scheduleCheck = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkLightSection);
      }
    };

    checkLightSection();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const shouldSkipEntrance = reducedMotion || entranceDone;
  const isPlayingEntrance =
    !shouldSkipEntrance && loaderComplete && introUnlocked && showRegisterCta;
  const isHeartbeatActive = !reducedMotion && entranceDone && introUnlocked;

  const showBrandAndCta = isAtTop;
  const showMobileBrand = isAtTop || mobileMenuOpen;

  const handleRegisterClick = () => {
    setMobileMenuOpen(false);
    goToRegister();
  };

  const handleLinkClick = (href: string) => {
    const wasMobileOpen = mobileMenuOpen;
    setMobileMenuOpen(false);
    scrollToSectionAnchor(href, {
      pathname,
      navigate,
      // El menú móvil tarda 300 ms en cerrarse; esperamos a que termine antes de navegar/scrollear.
      delayMs: wasMobileOpen ? 320 : 0,
    });
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 py-4 sm:py-5 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="relative flex items-center justify-between md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-2 lg:gap-4"
            aria-label="Navegación principal"
          >
            {/* Logo & Wordmark — visible en #inicio (y en menú móvil abierto); se oculta al hacer scroll */}
            <a
              href="#inicio"
              onClick={(e) => { e.preventDefault(); handleLinkClick('#inicio'); }}
              tabIndex={showMobileBrand ? 0 : -1}
              aria-hidden={!showMobileBrand}
              className={`flex items-center gap-2.5 lg:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] rounded-xl p-1 z-10 md:justify-self-start shrink-0 transition-[opacity,transform] duration-300 ease-out ${
                showMobileBrand
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-3 pointer-events-none'
              } ${
                showBrandAndCta
                  ? 'md:opacity-100 md:translate-y-0 md:pointer-events-auto'
                  : 'md:opacity-0 md:-translate-y-3 md:pointer-events-none'
              }`}
              aria-label="HOT COMPANY S.A.S. — Ir al inicio"
            >
              <div
                className="relative w-[34px] h-[34px] rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:shadow-[0_0_18px_rgba(255,106,19,0.5)]"
                style={{ background: '#0A0A0B', boxShadow: '0 0 12px rgba(225,6,0,0.3), 0 0 0 1px rgba(255,106,19,0.25)' }}
              >
                <img
                  src="/brand/logo.webp"
                  alt="HOT COMPANY logo"
                  className="w-full h-full object-contain"
                  style={{ mixBlendMode: 'screen', transform: 'scale(1.08)' }}
                />
              </div>

              <div className="flex flex-col leading-none">
                <span className="font-display font-semibold text-sm lg:text-[16.5px] tracking-[0.14em] lg:tracking-[0.18em] text-[#F5F1EC] group-hover:text-white transition-colors uppercase whitespace-nowrap">
                  Hot Company
                </span>
                <span className="font-mono text-[10px] text-[#FF6A13] tracking-widest mt-0.5">
                  S.A.S.
                </span>
              </div>
            </a>

            {/* Desktop Links — Isla dinámica glassmorphism exclusiva para los enlaces (siempre fija al hacer scroll) */}
            <div
              className={`hidden md:flex items-center justify-center gap-0.5 xl:gap-1 md:justify-self-center nav-glass-island rounded-full px-2 py-1 lg:px-2.5 lg:py-1 max-w-full pointer-events-auto ${
                isOverLight ? 'nav-glass-island--light' : ''
              }`}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                  className={`relative z-10 px-2 lg:px-3 xl:px-3.5 py-1.5 text-[11px] lg:text-[13px] xl:text-sm font-medium transition-colors duration-200 group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] whitespace-nowrap ${
                    isOverLight
                      ? 'text-[#0B0B0E]/90 hover:text-[#0B0B0E]'
                      : 'text-[#B8AFA8] hover:text-[#F5F1EC]'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {/* animated underline */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-2 right-2 lg:left-3 lg:right-3 xl:left-3.5 xl:right-3.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#E10600] to-[#FFB020] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />
                </a>
              ))}
            </div>

            {/* Desktop CTA — entrada cometa -> cápsula full glossy con latido "lub-dub" (solo en #inicio; se oculta al hacer scroll) */}
            {showRegisterCta ? (
              <div
                aria-hidden={!showBrandAndCta}
                className={`hidden md:flex items-center justify-end z-10 md:justify-self-end shrink-0 transition-[opacity,transform] duration-300 ease-out ${
                  showBrandAndCta
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-3 pointer-events-none'
                }`}
              >
                <motion.div
                  initial={
                    shouldSkipEntrance
                      ? false
                      : { clipPath: 'inset(0 100% 0 0 round 9999px)', opacity: 0 }
                  }
                  animate={
                    shouldSkipEntrance
                      ? { clipPath: 'none', opacity: 1 }
                      : isPlayingEntrance
                        ? { clipPath: 'inset(0 0% 0 0 round 9999px)', opacity: 1 }
                        : { clipPath: 'inset(0 100% 0 0 round 9999px)', opacity: 0 }
                  }
                  transition={
                    shouldSkipEntrance
                      ? { duration: 0 }
                      : { duration: 0.52, delay: 0.68, ease: [0.22, 1, 0.36, 1] }
                  }
                  style={{ borderRadius: '9999px' }}
                  onAnimationComplete={() => {
                    if (isPlayingEntrance) {
                      hasPlayedEntrance = true;
                      setEntranceDone(true);
                    }
                  }}
                >
                  <RegisterGlassCta
                    onClick={handleRegisterClick}
                    heartbeatActive={isHeartbeatActive}
                  />
                </motion.div>
              </div>
            ) : (
              <div className="hidden md:block md:justify-self-end" aria-hidden="true" />
            )}

            {/* Cometa de entrada: recorre la base del nav de izquierda a derecha hasta el botón */}
            {isPlayingEntrance && (
              <motion.span
                aria-hidden="true"
                initial={{ left: '18%', width: '64px', opacity: 0 }}
                animate={{
                  left: ['18%', '58%', '86%'],
                  width: ['64px', '190px', '48px'],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.25,
                  times: [0, 0.2, 0.84, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="hidden md:block absolute bottom-0.5 h-[3px] rounded-full pointer-events-none z-20"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #E10600 18%, #FF6A13 62%, #FFD166 100%)',
                  boxShadow:
                    '0 0 18px rgba(255,106,19,0.95), 0 0 8px rgba(255,176,32,0.95), 0 0 3px rgba(255,255,255,0.65)',
                }}
              />
            )}

            {/* Mobile toggle — siempre accesible y fijado al hacer scroll */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className={`md:hidden p-2.5 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] ml-auto pointer-events-auto ${
                isOverLight && !mobileMenuOpen
                  ? 'bg-white/80 backdrop-blur-xl border border-black/10 shadow-[0_8px_24px_-8px_rgba(11,11,14,0.18)] text-[#0B0B0E]'
                  : 'glass text-[#F5F1EC]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ opacity: 1, clipPath: 'circle(160% at calc(100% - 40px) 36px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 glass-strong flex flex-col pt-24 pb-10 px-6 sm:px-10 md:hidden"
          >
            <nav className="flex flex-col gap-2 my-auto" aria-label="Menú móvil">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.07, duration: 0.35 }}
                  className="flex items-center justify-between py-4 border-b border-white/[0.08] text-2xl font-display font-semibold text-[#F5F1EC] hover:text-[#FF6A13] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#A89F98]">0{idx + 1}</span>
                </motion.a>
              ))}
              {showRegisterCta && (
                <div className="pt-6">
                  <RegisterGlassCta
                    onClick={handleRegisterClick}
                    heartbeatActive={!reducedMotion && introUnlocked}
                    fullWidth
                  />
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

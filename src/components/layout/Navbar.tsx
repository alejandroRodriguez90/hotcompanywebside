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
  const { scrollDirection, isAtTop } = useScrollDirection(12);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const [entranceDone, setEntranceDone] = useState(() => hasPlayedEntrance || reducedMotion);

  useEffect(() => {
    if (loaderComplete && !showRegisterCta && !hasPlayedEntrance) {
      hasPlayedEntrance = true;
    }
  }, [loaderComplete, showRegisterCta]);

  const shouldSkipEntrance = reducedMotion || entranceDone;
  const isPlayingEntrance =
    !shouldSkipEntrance && loaderComplete && introUnlocked && showRegisterCta;
  const isHeartbeatActive = !reducedMotion && entranceDone && introUnlocked;

  const isHidden = scrollDirection === 'down' && !isAtTop && !mobileMenuOpen;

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
      // El menú móvil tarda 550 ms en cerrarse; esperamos a que termine antes de hacer scroll.
      delayMs: wasMobileOpen ? 580 : 0,
    });
  };

  const navbarBase = isAtTop
    ? 'bg-transparent py-5'
    : 'glass-strong rounded-none py-3 shadow-[0_8px_30px_rgba(0,0,0,0.6)]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out border-b ${
          isAtTop ? 'border-transparent' : 'border-white/[0.08]'
        } ${isHidden ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'} ${navbarBase}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="relative flex items-center justify-between md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-2 lg:gap-4"
            aria-label="Navegación principal"
          >
            {/* Logo & Wordmark */}
            <a
              href="#inicio"
              onClick={(e) => { e.preventDefault(); handleLinkClick('#inicio'); }}
              className="flex items-center gap-2.5 lg:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] rounded-xl p-1 z-10 md:justify-self-start shrink-0"
              aria-label="HOT COMPANY S.A.S. — Ir al inicio"
            >
              <div
                className="relative w-[34px] h-[34px] rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:shadow-[0_0_18px_rgba(255,106,19,0.5)]"
                style={{ background: '#0A0A0B', boxShadow: '0 0 12px rgba(225,6,0,0.3), 0 0 0 1px rgba(255,106,19,0.25)' }}
              >
                <img
                  src="/brand/logo.jpeg"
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

            {/* Desktop Links — Isla dinámica glassmorphism exclusiva para los enlaces */}
            <div className="hidden md:flex items-center justify-center gap-0.5 xl:gap-1 md:justify-self-center nav-glass-island rounded-full px-1.5 py-1 lg:px-2.5 lg:py-1.5 max-w-full">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                  className="relative z-10 px-2 lg:px-3 xl:px-3.5 py-1.5 text-[11px] lg:text-[13px] xl:text-sm font-medium text-[#B8AFA8] hover:text-[#F5F1EC] transition-colors duration-200 group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] whitespace-nowrap"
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

            {/* Desktop CTA — entrada cometa -> cápsula full glossy con latido "lub-dub" (contrapeso en /registro) */}
            {showRegisterCta ? (
              <div className="hidden md:flex items-center justify-end z-10 md:justify-self-end shrink-0">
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
                      : { duration: 0.42, delay: 0.36, ease: [0.22, 1, 0.36, 1] }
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
                initial={{ left: '22%', width: '48px', opacity: 0 }}
                animate={{
                  left: ['22%', '62%', '88%'],
                  width: ['48px', '140px', '32px'],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 0.65,
                  times: [0, 0.2, 0.82, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="hidden md:block absolute bottom-1 h-[1.5px] rounded-full pointer-events-none z-20"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #E10600 20%, #FF6A13 65%, #FFB020 100%)',
                  boxShadow: '0 0 10px rgba(255,106,19,0.75), 0 0 4px rgba(255,176,32,0.85)',
                }}
              />
            )}

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden p-2.5 rounded-xl glass text-[#F5F1EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] ml-auto"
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
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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

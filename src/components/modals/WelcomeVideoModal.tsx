import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Download, Volume2, VolumeX, X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { pauseActiveLenis, resumeActiveLenis, scrollToSectionAnchor } from '../../lib/scroll';
import { AppGalleryIcon, AppStoreIcon, GooglePlayIcon } from '../ui/StoreIcons';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt: () => Promise<void>;
}

export interface WelcomeVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])';

const ROLE_BUTTON_THEMES = {
  worker: {
    sheenClass: 'register-cta-sheen',
    outerShadow: '0 8px 18px -4px rgba(255,106,19,0.38)',
    ringGradient: 'linear-gradient(180deg, #FFB020 0%, #FF6A13 45%, #E10600 100%)',
    fillGradient:
      'linear-gradient(180deg, rgba(255,106,19,0.24) 0%, rgba(24,12,11,0.92) 52%, rgba(6,5,6,0.98) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 42%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#FF6A13]',
    arrowColor: 'text-white',
  },
  hotel: {
    sheenClass: 'hotel-cta-sheen',
    outerShadow: '0 8px 18px -4px rgba(59,130,246,0.38)',
    ringGradient: 'linear-gradient(180deg, #93C5FD 0%, #3B82F6 45%, #1D4ED8 100%)',
    fillGradient:
      'linear-gradient(180deg, rgba(59,130,246,0.26) 0%, rgba(12,18,34,0.92) 52%, rgba(5,8,16,0.98) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(191,219,254,0.10) 42%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#60A5FA]',
    arrowColor: 'text-[#93C5FD]',
  },
} as const;

interface GlossyRoleButtonProps {
  theme: keyof typeof ROLE_BUTTON_THEMES;
  label: string;
  onClick: () => void;
}

/** Botón estático con arquitectura full-glossy de 4 capas (anillo cristalino, fondo contraste, brillo superior y sheen). */
const GlossyRoleButton: React.FC<GlossyRoleButtonProps> = ({ theme, label, onClick }) => {
  const palette = ROLE_BUTTON_THEMES[theme];

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: '9999px',
        width: '100%',
        boxShadow: palette.outerShadow,
      }}
    >
      <button
        type="button"
        onClick={onClick}
        className={`${palette.sheenClass} group relative w-full flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] font-display font-bold text-xs sm:text-sm tracking-wide text-[#F5F1EC] select-none cursor-pointer active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-2 ${palette.focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]`}
        style={{
          position: 'relative',
          background: 'transparent',
          border: 'none',
          borderRadius: '9999px',
          overflow: 'hidden',
        }}
      >
        {/* z-index 0: Anillo cristalino de 1.5px */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '9999px',
            background: palette.ringGradient,
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.45)',
            zIndex: 0,
          }}
        />
        {/* z-index 1: Fondo interior con alto contraste vertical */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '1.5px',
            borderRadius: '9998px',
            background: palette.fillGradient,
            zIndex: 1,
          }}
        />
        {/* z-index 2: Highlight glossy convexo superior */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '1.5px',
            left: '1.5px',
            right: '1.5px',
            height: '55%',
            borderRadius: '9998px 9998px 40% 40%',
            background: palette.highlightGradient,
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        {/* z-index 4: Contenido encima del sheen (z-index 3) */}
        <span className="relative z-[4] inline-flex items-center justify-center gap-2">
          <span>{label}</span>
          <ArrowRight
            className={`w-4 h-4 ${palette.arrowColor} transition-transform duration-200 group-hover:translate-x-0.5`}
            strokeWidth={2}
          />
        </span>
      </button>
    </div>
  );
};

/** Capas de superficie negro vidrio moderno con reflejo glossy superior (estilo Contact.tsx). */
const NeutralGlassLayers: React.FC<{ radiusPx?: number }> = ({ radiusPx = 14 }) => (
  <>
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: `${radiusPx}px`,
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0.18) 100%)',
        zIndex: 0,
      }}
    />
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: '1px',
        borderRadius: `${radiusPx - 1}px`,
        background:
          'linear-gradient(180deg, rgba(34,34,40,0.90) 0%, rgba(14,14,17,0.95) 52%, rgba(6,6,8,0.98) 100%)',
        zIndex: 1,
      }}
    />
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: '1px',
        left: '1px',
        right: '1px',
        height: '55%',
        borderRadius: `${radiusPx - 1}px ${radiusPx - 1}px 40% 40%`,
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 45%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  </>
);

function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    nav.standalone === true
  );
}

export const WelcomeVideoModal: React.FC<WelcomeVideoModalProps> = ({ isOpen, onClose }) => {
  const reducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleId = useId();

  const [isMuted, setIsMuted] = useState(true);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => isRunningStandalone());
  const [installHint, setInstallHint] = useState<string | null>(null);

  // Escucha el evento nativo de instalación PWA (Chrome/Edge/Android)
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setInstallHint(null);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setInstallHint(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  // Bloqueo estricto del scroll de fondo (body, html y Lenis) mientras la modal está abierta
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    pauseActiveLenis();

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      resumeActiveLenis();
    };
  }, [isOpen]);

  // Asegura reproducción automática silenciada al abrir y pausa al cerrar
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isOpen) {
      videoEl.muted = isMuted;
      videoEl.play().catch(() => {
        // Fallback silencioso si el navegador bloquea autoplay con sonido
      });
    } else {
      videoEl.pause();
    }
  }, [isOpen, isMuted]);

  // Focus trap sin permitir cierre con Escape
  useEffect(() => {
    if (!isOpen) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      if (e.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === dialog) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
        previousActiveElement.focus();
      }
    };
  }, [isOpen]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
        if (!next) {
          videoRef.current.play().catch(() => {});
        }
      }
      return next;
    });
  }, []);

  const handleRoleNavigation = useCallback(
    (sectionHref: '#workers' | '#hoteles') => {
      onClose();
      // Esperar un tick tras cerrar para que se restaure el overflow y Lenis antes de hacer scroll suave.
      scrollToSectionAnchor(sectionHref, {
        pathname,
        navigate,
        delayMs: 80,
      });
    },
    [navigate, onClose, pathname],
  );

  const handleInstallClick = useCallback(async () => {
    if (isInstalled) {
      setInstallHint('La app ya está instalada en este dispositivo.');
      return;
    }

    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
        setInstallHint(null);
      }
      setDeferredPrompt(null);
      return;
    }

    const ua = navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    setInstallHint(
      isIos
        ? 'En Safari: toca Compartir → Añadir a pantalla de inicio.'
        : 'Usa el menú de tu navegador → «Instalar aplicación» o «Añadir a inicio».',
    );
  }, [deferredPrompt, isInstalled]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="welcome-video-modal-backdrop"
          data-lenis-prevent
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          // Modal obligatoria: el clic en el fondo NO cierra la modal
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[92vw] sm:w-[82vw] md:w-[72vw] lg:w-[68vw] max-w-4xl rounded-[28px] overflow-hidden outline-none"
            style={{
              backdropFilter: 'blur(28px) saturate(180%)',
              WebkitBackdropFilter: 'blur(28px) saturate(180%)',
              boxShadow:
                '0 28px 80px -12px rgba(225,6,0,0.32), 0 0 42px -8px rgba(255,106,19,0.24), 0 22px 50px -12px rgba(0,0,0,0.92)',
            }}
          >
            {/* z-index 0: Anillo 1.5px con degradado cálido suavizado */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '28px',
                background:
                  'linear-gradient(180deg, rgba(255,176,32,0.58) 0%, rgba(255,106,19,0.46) 45%, rgba(225,6,0,0.42) 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35)',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            />

            {/* z-index 1: Relleno negro con tinte cálido translúcido */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '1.5px',
                borderRadius: '26.5px',
                background:
                  'linear-gradient(180deg, rgba(36,19,16,0.88) 0%, rgba(12,11,14,0.94) 52%, rgba(6,5,6,0.97) 100%)',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />

            {/* z-index 2: Reflejo glossy superior nítido y compacto */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '1.5px',
                left: '1.5px',
                right: '1.5px',
                height: '46px',
                borderRadius: '26.5px 26.5px 40% 40%',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.04) 48%, transparent 100%)',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />

            {/* Botón X discreto en la esquina superior derecha */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar bienvenida"
              className="absolute top-3.5 right-3.5 z-20 w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.15] border border-white/15 flex items-center justify-center text-[#A89F98]/80 hover:text-[#F5F1EC] opacity-75 hover:opacity-100 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>

            {/* Contenedor interior scrollable para que las capas cubran todo el marco */}
            <div className="relative z-10 max-h-[92vh] overflow-y-auto p-4 sm:p-6">
              {/* Encabezado compacto */}
              <div className="flex items-center justify-between gap-3 pr-9 mb-3 sm:mb-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#F97316] shrink-0 shadow-[0_0_8px_#F97316]"
                />
                <h2
                  id={titleId}
                  className="font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase text-[#F5F1EC] truncate"
                >
                  Bienvenido a Hot Company
                </h2>
              </div>
              <span className="hidden sm:inline-flex items-center rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FBBF24]">
                Red Privada
              </span>
            </div>

            {/* Reproductor de video 16:9 */}
            <div className="relative z-10 w-full aspect-video rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
              <video
                ref={videoRef}
                src="/videos/welcome-modal.mp4"
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />

              {/* Botón claro para activar/desactivar sonido */}
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
                className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0E]/80 hover:bg-[#0B0B0E] backdrop-blur-md border border-white/20 px-3 py-1.5 text-xs font-sans font-medium text-[#F5F1EC] shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[#FBBF24]" strokeWidth={1.9} />
                    <span>Activar sonido</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#F97316]" strokeWidth={1.9} />
                    <span>Silenciar</span>
                  </>
                )}
              </button>
            </div>

            {/* Botones principales full-glossy debajo del video (sin latido) */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 sm:mt-5">
              <GlossyRoleButton
                theme="worker"
                label="Soy Worker"
                onClick={() => handleRoleNavigation('#workers')}
              />
              <GlossyRoleButton
                theme="hotel"
                label="Soy Hotel Aliado"
                onClick={() => handleRoleNavigation('#hoteles')}
              />
            </div>

            {/* Barra inferior PWA y tiendas con estilo negro vidrio glossy */}
            <div className="relative z-10 mt-4 pt-3.5 border-t border-white/[0.10] flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex flex-col items-center sm:items-start gap-1">
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="store-btn-sheen relative inline-flex items-center justify-center gap-2 rounded-[14px] px-4 py-2 text-xs font-sans font-medium text-[#F5F1EC] select-none hover:-translate-y-0.5 active:scale-[0.98] transition-transform duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    overflow: 'hidden',
                    boxShadow: '0 8px 20px -8px rgba(0,0,0,0.75)',
                  }}
                >
                  <NeutralGlassLayers radiusPx={14} />
                  <span className="relative z-[4] inline-flex items-center gap-2">
                    {isInstalled ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" strokeWidth={2} />
                        <span>App instalada</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-[#FBBF24]" strokeWidth={2} />
                        <span>Instalar App</span>
                      </>
                    )}
                  </span>
                </button>
                {installHint && (
                  <p className="text-[11px] font-sans text-[#A89F98] text-center sm:text-left">
                    {installHint}
                  </p>
                )}
              </div>

              {/* Badges de tiendas glass con reflejo superior y etiqueta "Pronto" */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {[
                  { id: 'appstore', label: 'App Store', icon: <AppStoreIcon size={15} /> },
                  { id: 'googleplay', label: 'Google Play', icon: <GooglePlayIcon size={15} /> },
                  { id: 'appgallery', label: 'AppGallery', icon: <AppGalleryIcon size={15} /> },
                ].map((store) => (
                  <div
                    key={store.id}
                    aria-label={`${store.label}: Pronto`}
                    className="store-btn-sheen relative inline-flex items-center gap-2 rounded-[14px] px-3 py-1.5 text-[11px] text-[#F5F1EC] select-none"
                    style={{
                      background: 'transparent',
                      overflow: 'hidden',
                      boxShadow: '0 8px 18px -8px rgba(0,0,0,0.7)',
                    }}
                  >
                    <NeutralGlassLayers radiusPx={14} />
                    <span className="relative z-[4] inline-flex items-center gap-1.5">
                      <span className="text-[#F5F1EC]/90 shrink-0">{store.icon}</span>
                      <span className="font-sans font-medium text-[#F5F1EC]/90">{store.label}</span>
                      <span className="rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/35 px-1.5 py-[1px] font-mono text-[9px] uppercase tracking-wider text-[#FBBF24]">
                        Pronto
                      </span>
                    </span>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Download, Volume2, VolumeX, X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { pauseActiveLenis, resumeActiveLenis } from '../../lib/scroll';
import { useNavigateWithLoader } from '../../context/NavigationPreloaderContext';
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
  const { navigateWithLoader } = useNavigateWithLoader();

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
        // Modal obligatoria: no se cierra con Escape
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
    (role: 'worker' | 'hotel') => {
      onClose();
      navigateWithLoader(`/registro?role=${role}`);
    },
    [navigateWithLoader, onClose],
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
          className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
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
            className="relative w-[92vw] sm:w-[82vw] md:w-[72vw] lg:w-[68vw] max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#0B0B0E] border border-white/15 p-4 sm:p-6 shadow-[0_28px_90px_-15px_rgba(0,0,0,0.95),0_0_48px_-14px_rgba(249,115,22,0.28)] outline-none"
          >
            {/* Resplandor ambiental sutil */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full blur-3xl opacity-25"
              style={{
                background: 'radial-gradient(circle, #EF4444 0%, #F97316 55%, transparent 80%)',
              }}
            />

            {/* Botón X discreto en la esquina superior derecha */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar bienvenida"
              className="absolute top-3.5 right-3.5 z-20 w-7 h-7 rounded-full bg-white/[0.04] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-[#A89F98]/55 hover:text-[#F5F1EC] opacity-60 hover:opacity-100 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>

            {/* Encabezado compacto */}
            <div className="relative z-10 flex items-center justify-between gap-3 pr-9 mb-3 sm:mb-4">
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
            <div className="relative z-10 w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/12 shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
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
                className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0E]/85 hover:bg-[#0B0B0E] backdrop-blur-md border border-white/20 px-3 py-1.5 text-xs font-sans font-medium text-[#F5F1EC] shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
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

            {/* Botones principales debajo del video */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 sm:mt-5">
              <button
                type="button"
                onClick={() => handleRoleNavigation('worker')}
                className="group relative flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-xs sm:text-sm font-bold tracking-wide text-white shadow-[0_12px_30px_-8px_rgba(239,68,68,0.55)] hover:brightness-110 active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0E]"
                style={{
                  background: 'linear-gradient(135deg, #EF4444 0%, #F97316 100%)',
                }}
              >
                <span>Soy Worker</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>

              <button
                type="button"
                onClick={() => handleRoleNavigation('hotel')}
                className="group relative flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-xs sm:text-sm font-bold tracking-wide text-[#F5F1EC] bg-[#141418] hover:bg-[#1A1A20] border border-[#FBBF24]/70 hover:border-[#FBBF24] shadow-[0_10px_28px_-12px_rgba(251,191,36,0.35)] active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0E]"
              >
                <span>Soy Hotel Aliado</span>
                <ArrowRight
                  className="w-4 h-4 text-[#FBBF24] transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>
            </div>

            {/* Barra discreta PWA y tiendas */}
            <div className="relative z-10 mt-4 pt-3.5 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex flex-col items-center sm:items-start gap-1">
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 px-3.5 py-1.5 text-xs font-sans font-medium text-[#F5F1EC] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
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
                </button>
                {installHint && (
                  <p className="text-[11px] font-sans text-[#A89F98] text-center sm:text-left">
                    {installHint}
                  </p>
                )}
              </div>

              {/* Badges de tiendas con etiqueta "Pronto" */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {[
                  { id: 'appstore', label: 'App Store', icon: <AppStoreIcon size={14} /> },
                  { id: 'googleplay', label: 'Google Play', icon: <GooglePlayIcon size={14} /> },
                  { id: 'appgallery', label: 'AppGallery', icon: <AppGalleryIcon size={14} /> },
                ].map((store) => (
                  <div
                    key={store.id}
                    aria-label={`${store.label}: Pronto`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] px-2.5 py-1 text-[11px] text-[#A89F98]"
                  >
                    <span className="text-[#F5F1EC]/80">{store.icon}</span>
                    <span className="font-sans">{store.label}</span>
                    <span className="rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/30 px-1.5 py-[1px] font-mono text-[9px] uppercase tracking-wider text-[#FBBF24]">
                      Pronto
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

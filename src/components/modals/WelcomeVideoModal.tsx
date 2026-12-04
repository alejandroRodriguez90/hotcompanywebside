import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX, X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { pauseActiveLenis, resumeActiveLenis } from '../../lib/scroll';
import { useNavigateWithLoader } from '../../context/NavigationPreloaderContext';
import { AppGalleryIcon, AppStoreIcon, GooglePlayIcon } from '../ui/StoreIcons';

export interface WelcomeVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AgeGateStatus = 'pending' | 'verified' | 'underage';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])';

function supportsHoverDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

interface SoftGlossyRoleButtonProps {
  roleTheme: 'worker' | 'hotel' | 'neutral';
  onClick: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const SOFT_GLOSSY_THEMES: Record<
  'worker' | 'hotel' | 'neutral',
  {
    sheenClass: string;
    outerShadow: string;
    ringGradient: string;
    ringInsetHighlight: string;
    fillGradient: string;
    highlightGradient: string;
    focusRing: string;
  }
> = {
  worker: {
    sheenClass: 'register-cta-sheen',
    outerShadow: '0 6px 14px -6px rgba(255,106,19,0.22)',
    ringGradient:
      'linear-gradient(180deg, rgba(255,176,32,0.58) 0%, rgba(255,106,19,0.50) 45%, rgba(225,6,0,0.46) 100%)',
    ringInsetHighlight: 'inset 0 1px 0 rgba(255,255,255,0.26)',
    fillGradient:
      'linear-gradient(180deg, rgba(255,106,19,0.14) 0%, rgba(20,12,12,0.92) 52%, rgba(8,7,9,0.96) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.04) 42%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#FF6A13]',
  },
  hotel: {
    sheenClass: 'hotel-cta-sheen',
    outerShadow: '0 6px 14px -6px rgba(59,130,246,0.22)',
    ringGradient:
      'linear-gradient(180deg, rgba(147,197,253,0.52) 0%, rgba(59,130,246,0.46) 45%, rgba(29,78,216,0.42) 100%)',
    ringInsetHighlight: 'inset 0 1px 0 rgba(255,255,255,0.26)',
    fillGradient:
      'linear-gradient(180deg, rgba(59,130,246,0.15) 0%, rgba(12,17,30,0.92) 52%, rgba(7,9,15,0.96) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(191,219,254,0.05) 42%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#60A5FA]',
  },
  neutral: {
    sheenClass: 'store-btn-sheen',
    outerShadow: '0 6px 14px -6px rgba(0,0,0,0.65)',
    ringGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0.16) 100%)',
    ringInsetHighlight: 'inset 0 1px 0 rgba(255,255,255,0.20)',
    fillGradient:
      'linear-gradient(180deg, rgba(34,34,40,0.88) 0%, rgba(16,16,20,0.94) 52%, rgba(8,8,10,0.97) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 42%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#FBBF24]',
  },
};

/**
 * Variante suavizada de GlossyButton para la modal: mantiene la estructura
 * de 4 capas de la página con menor glow exterior y saturación contenida.
 */
const SoftGlossyRoleButton: React.FC<SoftGlossyRoleButtonProps> = ({
  roleTheme,
  onClick,
  icon,
  children,
}) => {
  const palette = SOFT_GLOSSY_THEMES[roleTheme];
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${palette.sheenClass} group relative w-full min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 font-display font-bold text-xs sm:text-sm tracking-wide text-[#F5F1EC] select-none cursor-pointer active:scale-[0.98] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 ${palette.focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]`}
      style={{
        position: 'relative',
        background: 'transparent',
        border: 'none',
        borderRadius: '9999px',
        overflow: 'hidden',
        boxShadow: palette.outerShadow,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '9999px',
          background: palette.ringGradient,
          boxShadow: palette.ringInsetHighlight,
          zIndex: 0,
        }}
      />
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
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '1.5px',
          left: '1.5px',
          right: '1.5px',
          height: '52%',
          borderRadius: '9998px 9998px 40% 40%',
          background: palette.highlightGradient,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      <span className="relative z-[4] inline-flex items-center justify-center gap-2">
        <span>{children}</span>
        {icon && <span className="shrink-0">{icon}</span>}
      </span>
    </button>
  );
};

/** Ícono 3D volumétrico de advertencia para denegación de acceso (+18). */
const Warning3DIcon: React.FC = () => (
  <div className="relative flex items-center justify-center mb-5 select-none" aria-hidden="true">
    {/* Halo ambiental cálido detrás del ícono 3D */}
    <div
      className="absolute w-24 h-24 rounded-full blur-2xl opacity-65"
      style={{
        background:
          'radial-gradient(circle, rgba(255,106,19,0.55) 0%, rgba(225,6,0,0.35) 55%, transparent 75%)',
      }}
    />
    {/* Sombra de profundidad 3D proyectada */}
    <svg
      viewBox="0 0 120 120"
      className="relative w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_18px_24px_rgba(0,0,0,0.8)]"
      fill="none"
    >
      <defs>
        <linearGradient id="warn3d-extrude" x1="60" y1="14" x2="60" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A1B0C" />
          <stop offset="55%" stopColor="#6E0B06" />
          <stop offset="100%" stopColor="#3B0404" />
        </linearGradient>
        <linearGradient id="warn3d-face" x1="28" y1="16" x2="92" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD166" />
          <stop offset="38%" stopColor="#FF7A18" />
          <stop offset="85%" stopColor="#E10600" />
          <stop offset="100%" stopColor="#B80400" />
        </linearGradient>
        <linearGradient id="warn3d-gloss" x1="60" y1="18" x2="60" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="warn3d-mark" x1="60" y1="44" x2="60" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFE5C2" />
        </linearGradient>
      </defs>

      {/* Capa trasera extruida (volumen 3D) */}
      <path
        d="M52.2 21.6C55.6 15.6 64.4 15.6 67.8 21.6L104.2 85.4C107.6 91.4 103.3 98.8 96.4 98.8H23.6C16.7 98.8 12.4 91.4 15.8 85.4L52.2 21.6Z"
        transform="translate(0 6)"
        fill="url(#warn3d-extrude)"
      />

      {/* Cara frontal principal */}
      <path
        d="M52.2 18.6C55.6 12.6 64.4 12.6 67.8 18.6L104.2 82.4C107.6 88.4 103.3 95.8 96.4 95.8H23.6C16.7 95.8 12.4 88.4 15.8 82.4L52.2 18.6Z"
        fill="url(#warn3d-face)"
        stroke="rgba(255,220,165,0.65)"
        strokeWidth="2"
      />

      {/* Reflejo especular superior */}
      <path
        d="M54.1 22.8C56.7 18.2 63.3 18.2 65.9 22.8L86.4 58.6C70 63.5 50 63.5 33.6 58.6L54.1 22.8Z"
        fill="url(#warn3d-gloss)"
      />

      {/* Símbolo de exclamación con relieve */}
      <rect x="55" y="42" width="10" height="27" rx="5" fill="rgba(0,0,0,0.32)" transform="translate(0 2)" />
      <circle cx="60" cy="80" r="5.5" fill="rgba(0,0,0,0.32)" transform="translate(0 2)" />
      <rect x="55" y="42" width="10" height="27" rx="5" fill="url(#warn3d-mark)" />
      <circle cx="60" cy="80" r="5.5" fill="url(#warn3d-mark)" />
    </svg>
  </div>
);

/** Capas de superficie negro vidrio moderno para badges de tiendas activos. */
const NeutralGlassLayers: React.FC<{ radiusPx?: number }> = ({ radiusPx = 14 }) => (
  <>
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: `${radiusPx}px`,
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.08) 55%, rgba(255,255,255,0.12) 100%)',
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
          'linear-gradient(180deg, rgba(28,28,33,0.92) 0%, rgba(12,12,15,0.96) 52%, rgba(6,6,8,0.98) 100%)',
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
          'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 45%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  </>
);

export const WelcomeVideoModal: React.FC<WelcomeVideoModalProps> = ({ isOpen, onClose }) => {
  const reducedMotion = useReducedMotion();
  const { navigateWithLoader } = useNavigateWithLoader();

  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userExplicitlyMutedRef = useRef(false);
  const titleId = useId();

  const [isMuted, setIsMuted] = useState(false);
  const [showAudioControl, setShowAudioControl] = useState(false);
  const [ageStatus, setAgeStatus] = useState<AgeGateStatus>('pending');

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

  // Difiere el play del video un frame para permitir el paint inmediato del póster (LCP) sin competencia de red
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isOpen && ageStatus !== 'underage') {
      videoEl.muted = isMuted;
      const rafId = window.requestAnimationFrame(() => {
        videoEl.play().catch(() => {
          if (!isMuted) {
            videoEl.muted = true;
            videoEl.play().catch(() => {});
          }
        });
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    videoEl.pause();
    return undefined;
  }, [isOpen, isMuted, ageStatus]);

  // Si el navegador bloqueó el autoplay con sonido, reactiva el audio en la primera interacción del usuario
  useEffect(() => {
    if (!isOpen || ageStatus === 'underage') return;

    const unlockAudioOnFirstGesture = () => {
      const videoEl = videoRef.current;
      if (!videoEl || userExplicitlyMutedRef.current) return;
      if (videoEl.muted) {
        videoEl.muted = false;
        videoEl.play().catch(() => { });
      }
      setIsMuted(false);
    };

    window.addEventListener('pointerdown', unlockAudioOnFirstGesture, { once: true, capture: true });
    window.addEventListener('keydown', unlockAudioOnFirstGesture, { once: true, capture: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudioOnFirstGesture, { capture: true });
      window.removeEventListener('keydown', unlockAudioOnFirstGesture, { capture: true });
    };
  }, [isOpen, ageStatus]);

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
      userExplicitlyMutedRef.current = next;
      if (videoRef.current) {
        videoRef.current.muted = next;
        if (!next) {
          videoRef.current.play().catch(() => { });
        }
      }
      return next;
    });
  }, []);

  const handleRoleNavigation = useCallback(
    (route: '/registro?tipo=worker' | '/registro?tipo=hotel') => {
      onClose();
      navigateWithLoader(route);
    },
    [navigateWithLoader, onClose],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="welcome-video-modal-backdrop"
          data-lenis-prevent
          initial={false}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          // Modal obligatoria: el clic en el fondo NO cierra la modal
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[500] flex items-center justify-center p-1.5 sm:p-3 bg-black/75 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onMouseLeave={() => setShowAudioControl(false)}
            className="relative w-[96vw] max-w-[560px] sm:max-w-[610px] md:max-w-[650px] rounded-[30px] overflow-hidden outline-none"
            style={{
              backdropFilter: 'blur(28px) saturate(180%)',
              WebkitBackdropFilter: 'blur(28px) saturate(180%)',
              boxShadow:
                '0 30px 90px -12px rgba(225,6,0,0.34), 0 0 48px -8px rgba(255,106,19,0.26), 0 24px 55px -12px rgba(0,0,0,0.95)',
            }}
          >
            {/* z-index 0: Anillo 1.5px con degradado cálido */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '30px',
                background:
                  'linear-gradient(180deg, rgba(255,176,32,0.62) 0%, rgba(255,106,19,0.48) 45%, rgba(225,6,0,0.44) 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.38)',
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
                borderRadius: '28.5px',
                background:
                  'linear-gradient(180deg, rgba(38,20,17,0.90) 0%, rgba(12,11,14,0.95) 52%, rgba(6,5,6,0.98) 100%)',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />

            {/* z-index 2: Reflejo glossy superior */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '1.5px',
                left: '1.5px',
                right: '1.5px',
                height: '52px',
                borderRadius: '28.5px 28.5px 40% 40%',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 48%, transparent 100%)',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />

            {/* Botón X de cierre con presencia y contraste equilibrado tras verificar +18 */}
            {ageStatus === 'verified' && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar bienvenida"
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/55 hover:bg-white/[0.20] backdrop-blur-md border border-white/35 hover:border-white/55 flex items-center justify-center text-white shadow-[0_4px_14px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.25)] hover:scale-105 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <X className="w-4 h-4" strokeWidth={2.25} />
              </button>
            )}

            {/* Contenedor interior vertical ampliado con margen interno limpio */}
            <div className="relative z-10 max-h-[96dvh] overflow-y-auto overscroll-contain p-3 sm:p-4">
              {ageStatus === 'underage' ? (
                /* Pantalla de advertencia con ícono 3D por acceso denegado (+18): sin botones ni enlaces */
                <div className="py-10 sm:py-12 px-4 flex flex-col items-center text-center">
                  <Warning3DIcon />
                  <span className="inline-flex items-center rounded-full border border-[#FF6A13]/40 bg-[#FF6A13]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFB020] mb-3">
                    Acceso denegado · +18
                  </span>
                  <h2
                    id={titleId}
                    className="font-display font-extrabold text-xl sm:text-2xl text-white leading-snug mb-2.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
                  >
                    Tienes que ser mayor de edad para entrar
                  </h2>
                  <p className="text-xs sm:text-sm text-[#D6CEC7] leading-relaxed max-w-[330px] mb-3">
                    El acceso está restringido y denegado para menores de edad. Se requiere ser mayor de 18 años para ingresar a esta plataforma.
                  </p>
                  <p className="text-[11px] font-mono text-[#A89F98]/85 max-w-[300px]">
                    Recarga la página si deseas volver a verificar tu edad.
                  </p>
                </div>
              ) : (
                <>
                  {/* Encabezado centrado, limpio y sin colisión con el botón X */}
                  <div
                    className={`mb-3 sm:mb-3.5 text-center ${ageStatus === 'verified' ? 'px-10' : ''
                      }`}
                  >
                    <div className="flex items-center justify-center gap-2 mb-1.5">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#F97316] shrink-0 shadow-[0_0_8px_#F97316]"
                      />
                      <span className="inline-flex items-center rounded-full border border-[#FBBF24]/35 bg-[#FBBF24]/12 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#FBBF24]">
                        +18 · Red Privada
                      </span>
                    </div>
                    <h2
                      id={titleId}
                      className="font-display font-extrabold text-[17px] sm:text-[20px] tracking-[0.03em] text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
                    >
                      Bienvenido a HotCompany
                    </h2>
                  </div>

                  {/* Marco con efecto debossing / relieve sutil y video ajustado al 100% del ancho */}
                  <div
                    className="relative z-10 w-full rounded-[22px] p-[3px]"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.78) 0%, rgba(255,255,255,0.06) 52%, rgba(255,255,255,0.16) 100%)',
                      boxShadow:
                        'inset 0 2px 6px rgba(0,0,0,0.88), inset 0 -1px 0 rgba(255,255,255,0.14), 0 16px 36px -8px rgba(0,0,0,0.85), 0 0 26px -6px rgba(255,106,19,0.22)',
                    }}
                  >
                    <div
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse' && supportsHoverDevice()) {
                          setShowAudioControl(true);
                        }
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === 'mouse') {
                          setShowAudioControl(false);
                        }
                      }}
                      onTouchStart={() => {
                        if (!supportsHoverDevice()) {
                          setShowAudioControl(true);
                        }
                      }}
                      onTouchEnd={() => {
                        if (!supportsHoverDevice()) {
                          setShowAudioControl(false);
                        }
                      }}
                      onTouchCancel={() => setShowAudioControl(false)}
                      onClick={(e) => {
                        // En dispositivos táctiles/responsive sin hover, tocar el video alterna el audio y oculta el ícono
                        if (!supportsHoverDevice()) {
                          e.stopPropagation();
                          handleToggleMute();
                          setShowAudioControl(false);
                        }
                      }}
                      className="relative w-full h-[min(62dvh,620px)] sm:h-[min(65dvh,680px)] rounded-[19px] overflow-hidden bg-black border border-white/15"
                    >
                      <video
                        ref={videoRef}
                        src="/videos/HotCompany.mp4"
                        poster="/videos/HotCompany-poster.jpg"
                        autoPlay
                        muted={isMuted}
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain"
                      />

                      {/* Bisel interior sutil para reforzar la profundidad sobre el video */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[19px]"
                        style={{
                          boxShadow:
                            'inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -18px 34px rgba(0,0,0,0.36)',
                        }}
                      />

                      {/* Control de audio glassy centrado (oculto en reposo; visible en hover de escritorio o momentáneamente al tocar) */}
                      <div
                        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-all duration-200 ${
                          showAudioControl ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleMute();
                            e.currentTarget.blur();
                            if (!supportsHoverDevice()) {
                              setShowAudioControl(false);
                            }
                          }}
                          aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
                          className={`${
                            showAudioControl ? 'pointer-events-auto' : 'pointer-events-none'
                          } group flex flex-col items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none`}
                        >
                          <span
                            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/35 transition-transform duration-200 group-hover:scale-105 group-active:scale-95 group-focus-visible:ring-2 group-focus-visible:ring-[#FBBF24]"
                            style={{
                              background:
                                'linear-gradient(145deg, rgba(255,255,255,0.24) 0%, rgba(16,16,20,0.62) 100%)',
                              boxShadow:
                                '0 10px 30px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.42)',
                            }}
                          >
                            {isMuted ? (
                              <VolumeX className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow" strokeWidth={2} />
                            ) : (
                              <Volume2 className="w-6 h-6 sm:w-7 sm:h-7 text-[#FBBF24] drop-shadow" strokeWidth={2} />
                            )}
                          </span>
                          <span className="rounded-full bg-black/60 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[10px] font-sans font-medium tracking-wide text-white shadow">
                            {isMuted ? 'Activar sonido' : 'Silenciar'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Botones glassmorphism: filtro de edad inicial -> roles activos sin navegación */}
                  {ageStatus === 'pending' ? (
                    <div className="relative z-10 flex flex-col gap-2.5 mt-4">
                      <SoftGlossyRoleButton
                        roleTheme="worker"
                        onClick={() => setAgeStatus('verified')}
                        icon={
                          <ArrowRight
                            className="w-4 h-4 text-[#F5F1EC] transition-transform duration-200 group-hover:translate-x-0.5"
                            strokeWidth={2}
                          />
                        }
                      >
                        Tengo 18 años o más - Entrar
                      </SoftGlossyRoleButton>
                      <SoftGlossyRoleButton
                        roleTheme="neutral"
                        onClick={() => setAgeStatus('underage')}
                      >
                        Soy menor de 18 años - Salir
                      </SoftGlossyRoleButton>
                    </div>
                  ) : (
                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                      <SoftGlossyRoleButton
                        roleTheme="worker"
                        onClick={() => handleRoleNavigation('/registro?tipo=worker')}
                        icon={
                          <ArrowRight
                            className="w-4 h-4 text-[#F5F1EC] transition-transform duration-200 group-hover:translate-x-0.5"
                            strokeWidth={2}
                          />
                        }
                      >
                        Soy Worker
                      </SoftGlossyRoleButton>
                      <SoftGlossyRoleButton
                        roleTheme="hotel"
                        onClick={() => handleRoleNavigation('/registro?tipo=hotel')}
                        icon={
                          <ArrowRight
                            className="w-4 h-4 text-[#93C5FD]/90 transition-transform duration-200 group-hover:translate-x-0.5"
                            strokeWidth={2}
                          />
                        }
                      >
                        Soy Hotel Aliado
                      </SoftGlossyRoleButton>
                    </div>
                  )}

                  {/* Barra inferior: botones de tiendas visualmente activos sin navegación */}
                  <div className="relative z-10 mt-3.5 pt-3 border-t border-white/[0.10] flex flex-wrap items-center justify-center gap-2">
                    {[
                      { id: 'appstore', label: 'App Store', icon: <AppStoreIcon size={14} /> },
                      { id: 'googleplay', label: 'Google Play', icon: <GooglePlayIcon size={14} /> },
                      { id: 'appgallery', label: 'AppGallery', icon: <AppGalleryIcon size={14} /> },
                    ].map((store) => (
                      <button
                        key={store.id}
                        type="button"
                        onClick={(e) => e.preventDefault()}
                        aria-label={`${store.label} (Pronto)`}
                        className="store-btn-sheen relative inline-flex items-center gap-1.5 rounded-[14px] px-2.5 py-1.5 text-[11px] text-[#F5F1EC] cursor-pointer select-none hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          overflow: 'hidden',
                          boxShadow:
                            '0 8px 20px -8px rgba(0,0,0,0.8), 0 0 14px -6px rgba(255,176,32,0.22)',
                        }}
                      >
                        <NeutralGlassLayers radiusPx={14} />
                        <span className="relative z-[4] inline-flex items-center gap-1.5">
                          <span className="text-white shrink-0">{store.icon}</span>
                          <span className="font-sans font-medium text-[#F5F1EC]">{store.label}</span>
                          <span className="rounded-full bg-[#FBBF24]/20 border border-[#FBBF24]/45 px-1.5 py-[1px] font-mono text-[9px] font-semibold uppercase tracking-wider text-[#FBBF24]">
                            PRONTO
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

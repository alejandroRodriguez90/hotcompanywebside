import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { CAROUSEL_SLIDES } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const AUTOPLAY_INTERVAL_MS = 4500;
const PROGRESS_TICK_MS = 50;

/** Dado azul decorativo con flotación sutil en la esquina del carrusel. */
const FloatingBlueDice: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => (
  <motion.div
    aria-hidden="true"
    animate={
      reducedMotion
        ? undefined
        : {
            y: [0, -7, 0],
            rotate: [-4, 4, -4],
          }
    }
    transition={
      reducedMotion
        ? undefined
        : {
            duration: 4.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }
    }
    className="pointer-events-none select-none absolute -top-2 right-1 sm:top-0 sm:right-2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border border-sky-300/45 shadow-[0_10px_28px_rgba(37,99,235,0.48),inset_0_1px_1px_rgba(255,255,255,0.45)]"
    style={{
      background: 'linear-gradient(145deg, #38BDF8 0%, #2563EB 52%, #1D4ED8 100%)',
    }}
  >
    {/* Puntos del dado (cara 5) */}
    <div className="grid grid-cols-3 grid-rows-3 gap-1 w-6 h-6 place-items-center">
      <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
      <span />
      <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
      <span />
      <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
      <span />
      <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
      <span />
      <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
    </div>
  </motion.div>
);

export const Carousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const lastTickRef = useRef<number | null>(null);

  const total = CAROUSEL_SLIDES.length;

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setCurrent((index + total) % total);
      setElapsedMs(0);
      lastTickRef.current = null;
    },
    [total],
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  const autoplayPaused = reducedMotion || isPaused || isDragging || isHovered || isFocused;

  // Autoplay sincronizado con el progreso de la píldora activa (4500 ms)
  useEffect(() => {
    if (autoplayPaused) {
      lastTickRef.current = null;
      return;
    }

    lastTickRef.current = performance.now();
    const interval = window.setInterval(() => {
      const now = performance.now();
      const delta = lastTickRef.current !== null ? now - lastTickRef.current : PROGRESS_TICK_MS;
      lastTickRef.current = now;

      setElapsedMs((prevElapsed) => {
        const nextElapsed = prevElapsed + delta;
        if (nextElapsed >= AUTOPLAY_INTERVAL_MS) {
          setCurrent((prevCurrent) => (prevCurrent + 1) % total);
          return 0;
        }
        return nextElapsed;
      });
    }, PROGRESS_TICK_MS);

    return () => window.clearInterval(interval);
  }, [autoplayPaused, total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  // Drag / Swipe handling con umbral de 8px
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragStartRef.current = e.clientX;
    isDraggingRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartRef.current === 0) return;
    const diff = e.clientX - dragStartRef.current;
    if (!isDraggingRef.current && Math.abs(diff) > 8) {
      isDraggingRef.current = true;
      setIsDragging(true);
    }
    if (isDraggingRef.current) {
      setDragOffset(diff);
    }
  };

  const handlePointerUp = () => {
    if (isDraggingRef.current) {
      if (dragOffset > 45) {
        prev();
      } else if (dragOffset < -45) {
        next();
      }
      setIsDragging(false);
      setDragOffset(0);
    }
    dragStartRef.current = 0;
    isDraggingRef.current = false;
  };

  const activeSlide = CAROUSEL_SLIDES[current];
  const activeProgressPct = Math.min((elapsedMs / AUTOPLAY_INTERVAL_MS) * 100, 100);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Beneficios principales de Hot Company"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative w-full max-w-full select-none outline-none flex flex-col items-center justify-center py-2"
    >
      {/* Dado azul flotante en esquina */}
      <FloatingBlueDice reducedMotion={reducedMotion} />

      {/* ── COVERFLOW 3D VIEWPORT ───────────────────────────────── */}
      <div
        className="relative w-full h-[320px] sm:h-[420px] md:h-[465px] flex items-center justify-center overflow-visible"
        style={{
          perspective: isMobile ? '900px' : '1250px',
          perspectiveOrigin: '50% 50%',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Contenedor 1:1 para mostrar completas las piezas 1024x1024 */}
        <div
          className="relative w-[275px] sm:w-[375px] md:w-[420px] aspect-square flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {CAROUSEL_SLIDES.map((slide, idx) => {
            let diff = idx - current;
            while (diff > total / 2) diff -= total;
            while (diff < -total / 2) diff += total;

            const absDiff = Math.abs(diff);
            const isActive = diff === 0;
            const isNeighbor = absDiff === 1;
            const isHidden = !isActive && !isNeighbor;

            const stepX = isMobile ? 135 : 210;
            const translateX = isHidden
              ? (Math.sign(diff) || 1) * (stepX * 1.5)
              : diff * stepX + (isDragging ? dragOffset * 0.45 : 0);
            const translateY = isActive ? 0 : 12;
            const translateZ = isActive ? 0 : isHidden ? -260 : -130;
            const rotateY = isActive ? 0 : diff > 0 ? -14 : 14;
            const scale = isActive ? 1 : isHidden ? 0.7 : 0.88;
            const opacity = isActive ? 1 : isHidden ? 0 : 0.62;
            const zIndex = isActive ? 30 : isHidden ? 0 : 10;

            const targetTransform = {
              x: translateX,
              y: translateY,
              z: translateZ,
              rotateY,
              scale,
              opacity,
            };

            return (
              <motion.div
                key={slide.id}
                onClick={() => {
                  if (!isActive) goTo(idx);
                }}
                initial={
                  reducedMotion
                    ? {
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 0.95,
                      }
                    : targetTransform
                }
                animate={
                  reducedMotion
                    ? {
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 0.95,
                      }
                    : targetTransform
                }
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 28,
                  mass: 0.72,
                }}
                className="absolute inset-0 select-none will-change-transform"
                style={{
                  transformStyle: 'preserve-3d',
                  zIndex,
                  cursor: isActive ? 'grab' : isHidden ? 'default' : 'pointer',
                  pointerEvents: isHidden ? 'none' : 'auto',
                  visibility: isHidden ? 'hidden' : 'visible',
                  display: reducedMotion && !isActive ? 'none' : 'block',
                  filter: !reducedMotion && isNeighbor ? 'blur(1.5px)' : 'none',
                }}
                title={isActive ? 'Arrastrar' : `Ver ${slide.title}`}
                aria-hidden={!isActive}
              >
                {/* Marco tipo pantalla de teléfono / passepartout oscuro */}
                <div
                  onMouseEnter={() => {
                    if (isActive) setIsHovered(true);
                  }}
                  onMouseLeave={() => {
                    if (isActive) setIsHovered(false);
                  }}
                  onFocus={() => {
                    if (isActive) setIsFocused(true);
                  }}
                  onBlur={() => {
                    if (isActive) setIsFocused(false);
                  }}
                  className={`w-full h-full rounded-[34px] sm:rounded-[38px] p-2 sm:p-2.5 bg-[#0B0B0E] relative overflow-hidden ${
                    isActive ? 'active:cursor-grabbing' : 'hover:opacity-95'
                  }`}
                  style={{
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    boxShadow: isActive
                      ? '0 30px 80px -20px rgba(0,0,0,0.95), 0 0 42px -10px rgba(249,115,22,0.38), inset 0 1px 1px rgba(255,255,255,0.22)'
                      : '0 16px 45px -15px rgba(0,0,0,0.85), inset 0 1px 1px rgba(255,255,255,0.12)',
                  }}
                >
                  {/* Contenedor interno redondeado */}
                  <div className="w-full h-full rounded-[26px] sm:rounded-[30px] overflow-hidden bg-[#0A0A0B] relative">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding={idx === 0 ? 'sync' : 'async'}
                      fetchPriority={idx === 0 ? 'high' : 'low'}
                      width="1024"
                      height="1024"
                      className="w-full h-full object-cover"
                    />

                    {/* Viñeta sutil superior/inferior para mejorar contraste */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(11,11,14,0.48) 0%, transparent 32%, transparent 72%, rgba(11,11,14,0.35) 100%)',
                      }}
                    />

                    {/* Tarjeta flotante glassmorphism con borde dorado/naranja */}
                    <motion.div
                      initial={false}
                      animate={
                        reducedMotion
                          ? { opacity: isActive ? 1 : 0.8, y: 0 }
                          : isActive
                            ? { opacity: 1, y: [0, -4, 0] }
                            : { opacity: 0.78, y: 0 }
                      }
                      transition={
                        reducedMotion || !isActive
                          ? { duration: 0.25 }
                          : {
                              y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                              opacity: { duration: 0.25 },
                            }
                      }
                      className="pointer-events-none absolute top-3 left-3 right-3 sm:top-3.5 sm:left-3.5 sm:right-auto sm:max-w-[90%] z-20 rounded-2xl bg-[#0B0B0E]/82 backdrop-blur-md px-3.5 py-2.5 border border-[#FBBF24]/55 shadow-[0_12px_28px_rgba(0,0,0,0.65),0_0_18px_-4px_rgba(249,115,22,0.45)]"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="text-base sm:text-lg leading-none shrink-0"
                        >
                          {slide.emoji}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display font-bold text-[11px] sm:text-xs text-[#F5F1EC] leading-tight truncate">
                            {slide.title}
                          </p>
                          <p className="font-sans text-[10px] sm:text-[11px] text-[#FBBF24] leading-tight mt-0.5 truncate">
                            {slide.subtitle}
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Oscurecimiento suave para tarjetas vecinas */}
                    {!isActive && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#050505]/35 pointer-events-none"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Píldoras inferiores con progreso de 4500ms ─────────── */}
      <div
        className="mt-4 sm:mt-5 flex items-center gap-2 px-3.5 py-2 glass rounded-full z-40 border border-white/12"
        role="tablist"
        aria-label="Paginación de diapositivas"
      >
        {CAROUSEL_SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ir al slide ${idx + 1} de ${total}: ${slide.title} (${slide.subtitle})`}
              onClick={() => goTo(idx)}
              className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                isActive ? 'w-11 bg-white/15' : 'w-2.5 bg-white/25 hover:bg-white/45'
              }`}
            >
              {isActive && (
                <span
                  className="block h-full rounded-full transition-[width] duration-75 ease-linear"
                  style={{
                    width: reducedMotion ? '100%' : `${activeProgressPct}%`,
                    background: 'linear-gradient(90deg, #EF4444 0%, #F97316 100%)',
                    boxShadow: '0 0 10px rgba(249,115,22,0.8)',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Anuncio accesible para lectores de pantalla */}
      <div aria-live="polite" className="sr-only">
        Slide {current + 1} de {total}: {activeSlide.title} — {activeSlide.subtitle}
      </div>
    </div>
  );
};

export const HeroPhoneCarousel = Carousel;

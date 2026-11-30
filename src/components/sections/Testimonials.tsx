import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Quote } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_CONTENT } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const Testimonials: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [imgErrors, setImgErrors] = useState<Set<string>>(new Set());

  // Pausar animación cuando la sección sale del viewport
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || reducedMotion) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  const isPaused = reducedMotion || !isInView || isInteracting || isUserPaused;
  const items = reducedMotion ? TESTIMONIALS : [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonios"
      className="relative pt-28 pb-28 sm:pt-36 sm:pb-36 overflow-hidden bg-[#FFFFFF]"
    >
      {/* Transición superior: #0A0A0B (HowItWorks) -> #FFFFFF — 10 stops para suavizar banding */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[140px] sm:h-[170px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,11,1) 0%, rgba(10,10,11,0.93) 10%, rgba(10,10,11,0.84) 20%, rgba(10,10,11,0.72) 30%, rgba(10,10,11,0.59) 42%, rgba(10,10,11,0.44) 54%, rgba(10,10,11,0.30) 65%, rgba(10,10,11,0.17) 76%, rgba(10,10,11,0.07) 87%, rgba(10,10,11,0) 100%)',
        }}
      />

      {/* Transición inferior: #FFFFFF -> #0A0A0B (Contact) — 10 stops para suavizar banding */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[140px] sm:h-[170px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,11,0) 0%, rgba(10,10,11,0.07) 13%, rgba(10,10,11,0.17) 24%, rgba(10,10,11,0.30) 35%, rgba(10,10,11,0.44) 46%, rgba(10,10,11,0.59) 58%, rgba(10,10,11,0.72) 70%, rgba(10,10,11,0.84) 80%, rgba(10,10,11,0.93) 90%, rgba(10,10,11,1) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (recoloreado para fondo blanco) */}
        <div className="text-center mb-14 sm:mb-16">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] border border-black/10 px-4 py-1.5 mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E10600] animate-pulse" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#C2410C] font-semibold">
              {TESTIMONIALS_CONTENT.tagline}
            </span>
          </motion.div>

          <motion.h2
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-[#0A0A0B] tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw + 0.5rem, 3.2rem)' }}
          >
            {TESTIMONIALS_CONTENT.title}
          </motion.h2>

          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-[#524B47] max-w-xl mx-auto leading-relaxed"
          >
            {TESTIMONIALS_CONTENT.subtitle}
          </motion.p>
        </div>

        {/* Motion Row — Carrusel continuo horizontal */}
        <div
          ref={wrapperRef}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Testimonios de hoteles aliados y workers"
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          onFocus={() => setIsInteracting(true)}
          onBlur={() => setIsInteracting(false)}
          onPointerDown={() => setIsInteracting(true)}
          onPointerUp={() => setIsInteracting(false)}
          onPointerCancel={() => setIsInteracting(false)}
          onTouchStart={() => setIsInteracting(true)}
          onTouchEnd={() => setIsInteracting(false)}
          className="outline-none"
        >
          {/* Contenedor con desvanecido lateral suave (o scroll manual en reduced-motion) */}
          <div
            className={`relative w-full ${
              reducedMotion ? 'overflow-x-auto snap-x snap-mandatory pb-2' : 'overflow-hidden'
            }`}
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div
              className={`flex items-stretch gap-5 sm:gap-6 w-max ${
                reducedMotion ? 'px-4' : 'pr-5 sm:pr-6 testimonials-motion-track'
              }`}
              style={
                reducedMotion
                  ? undefined
                  : { animationPlayState: isPaused ? 'paused' : 'running' }
              }
            >
              {items.map((item, idx) => {
                const isDuplicate = !reducedMotion && idx >= TESTIMONIALS.length;
                const isHotel = item.type === 'hotel';

                return (
                  <article
                    key={`${item.name}-${idx}`}
                    aria-hidden={isDuplicate}
                    className="w-[300px] sm:w-[380px] md:w-[440px] shrink-0 select-none snap-center"
                  >
                    {/* Tarjeta "glass negro moderno" flotando sobre blanco */}
                    <div
                      className="relative w-full h-full min-h-[380px] sm:min-h-[430px] rounded-[32px] p-8 sm:p-11 overflow-hidden flex flex-col justify-between gap-7"
                      style={{
                        boxShadow:
                          '0 24px 52px -16px rgba(10,10,11,0.36), 0 10px 20px -8px rgba(10,10,11,0.20)',
                      }}
                    >
                      {/* z-index 0: Anillo exterior — técnica exacta store button */}
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '32px',
                          background:
                            'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0.18) 100%)',
                          zIndex: 0,
                        }}
                      />
                      {/* z-index 1: Relleno interior negro vidrio moderno */}
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: '1px',
                          borderRadius: '31px',
                          background:
                            'linear-gradient(180deg, rgba(32,32,36,0.94) 0%, rgba(14,14,17,0.97) 52%, rgba(6,6,8,0.99) 100%)',
                          zIndex: 1,
                        }}
                      />
                      {/* z-index 2: Highlight glossy superior — técnica exacta store button (28px fijo) */}
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '1px',
                          left: '1px',
                          right: '1px',
                          height: '28px',
                          borderRadius: '31px 31px 40% 40%',
                          background:
                            'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 45%, transparent 100%)',
                          pointerEvents: 'none',
                          zIndex: 2,
                        }}
                      />

                      {/* z-index 3: Contenido de la tarjeta */}
                      <div className="relative z-[3] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                              isHotel
                                ? 'border-[#3B6EA5]/45 bg-[#3B6EA5]/18 text-[#9BC3F0]'
                                : 'border-[#FF6A13]/40 bg-[#FF6A13]/15 text-[#FFB020]'
                            }`}
                          >
                            {isHotel ? 'Hotel Aliado' : 'Worker'}
                          </span>
                          <Quote
                            className="w-6 h-6 shrink-0"
                            style={{ color: 'rgba(255,106,19,0.70)' }}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>

                        <p className="font-sans text-base sm:text-lg text-[#F5F1EC] leading-relaxed">
                          “{item.quote}”
                        </p>
                      </div>

                      <div className="relative z-[3] flex items-center gap-4 pt-4 border-t border-white/[0.08]">
                        <div
                          className="w-[70px] h-[70px] sm:w-20 sm:h-20 rounded-full flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(255,106,19,0.35)] border border-white/20 overflow-hidden"
                          style={{ background: imgErrors.has(item.initials) ? 'var(--gradient-brand)' : undefined }}
                          aria-hidden="true"
                        >
                          {imgErrors.has(item.initials) ? (
                            <span className="font-display text-base sm:text-lg font-bold text-[#F5F1EC] tracking-wide">
                              {item.initials}
                            </span>
                          ) : (
                            <img
                              src={`/testimonials/${item.initials}.webp`}
                              alt={item.name}
                              className="w-full h-full object-cover rounded-full"
                              onError={() =>
                                setImgErrors((prev) => new Set(prev).add(item.initials))
                              }
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-display font-semibold text-base sm:text-lg text-[#F5F1EC] truncate">
                            {item.name}
                          </p>
                          <p className="font-sans text-xs sm:text-sm text-[#A89F98] truncate">
                            {item.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Control discreto de Pausa / Reanudar para lectura cómoda */}
          {!reducedMotion && (
            <div className="mt-8 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-pressed={isUserPaused}
                aria-label={isUserPaused ? 'Reanudar testimonios' : 'Pausar testimonios'}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#0A0A0B] hover:border-[#FF6A13] hover:text-[#E10600] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13]"
              >
                {isUserPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    Reanudar
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    Pausar
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes testimonials-marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .testimonials-motion-track {
          animation: testimonials-marquee 40s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
};

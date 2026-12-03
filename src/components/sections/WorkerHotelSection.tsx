import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Clock,
  CreditCard,
  Scale,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import {
  HOTELS_SECTION_CONTENT,
  ORBIT_IMAGES,
  WORKERS_SECTION_CONTENT,
  WORKER_HOTEL_ID,
  type RoleSectionPoint,
} from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useNavigateWithLoader } from '../../context/NavigationPreloaderContext';
import { GlossyButton } from '../ui/GlossyButton';
import { PulseOrbit } from './PulseOrbit';

const POINT_ICON_MAP: Record<RoleSectionPoint['icon'], LucideIcon> = {
  ShieldCheck,
  Building2,
  Wallet,
  SlidersHorizontal,
  Clock,
  UserCheck,
  CreditCard,
  Scale,
};

const RolePointsGrid: React.FC<{
  points: RoleSectionPoint[];
  variant: 'hotel' | 'worker';
}> = ({ points, variant }) => {
  const isHotel = variant === 'hotel';
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
      {points.map((point) => {
        const Icon = POINT_ICON_MAP[point.icon];
        return (
          <div
            key={point.title}
            className="rounded-2xl p-3.5 bg-white/90 backdrop-blur-sm border border-black/[0.06] shadow-[0_8px_24px_-14px_rgba(11,11,14,0.14)] hover:border-black/15 transition-colors"
          >
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border ${
                  isHotel
                    ? 'bg-blue-50 border-blue-200/80 text-[#1D4ED8]'
                    : 'bg-orange-50 border-orange-200/80 text-[#E10600]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-xs text-[#0B0B0E] leading-snug">
                  {point.title}
                </h3>
                <p className="font-sans text-[11px] text-[#6B625C] leading-relaxed mt-1">
                  {point.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const WorkerHotelSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const { navigateWithLoader } = useNavigateWithLoader();

  return (
    <section
      id={WORKER_HOTEL_ID}
      data-nav-theme="light"
      className="relative pt-28 pb-28 sm:pt-36 sm:pb-36 bg-[#FFFFFF] text-[#0B0B0E] overflow-hidden"
    >
      {/* Transición superior: #0A0A0B -> #FFFFFF — 10 stops igual que "Historias de Nuestra Red" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[140px] sm:h-[170px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,11,1) 0%, rgba(10,10,11,0.93) 10%, rgba(10,10,11,0.84) 20%, rgba(10,10,11,0.72) 30%, rgba(10,10,11,0.59) 42%, rgba(10,10,11,0.44) 54%, rgba(10,10,11,0.30) 65%, rgba(10,10,11,0.17) 76%, rgba(10,10,11,0.07) 87%, rgba(10,10,11,0) 100%)',
        }}
      />

      {/* Transición inferior: #FFFFFF -> #0A0A0B — 10 stops igual que "Historias de Nuestra Red" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[140px] sm:h-[170px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,11,0) 0%, rgba(10,10,11,0.07) 13%, rgba(10,10,11,0.17) 24%, rgba(10,10,11,0.30) 35%, rgba(10,10,11,0.44) 46%, rgba(10,10,11,0.59) 58%, rgba(10,10,11,0.72) 70%, rgba(10,10,11,0.84) 80%, rgba(10,10,11,0.93) 90%, rgba(10,10,11,1) 100%)',
        }}
      />

      {/* Acento ambiental sutil sobre el lienzo claro */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(55% 40% at 15% 28%, rgba(59,130,246,0.06) 0%, transparent 70%), radial-gradient(55% 40% at 85% 72%, rgba(255,106,19,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 xl:gap-8 items-center">
          {/* ── Columna izquierda: Hoteles (superior) + CTA Worker (mitad izquierda) ── */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative z-20 flex flex-col items-start gap-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-300/60 px-3.5 py-1">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
              <span className="font-mono text-[10px] font-semibold tracking-widest uppercase text-[#B45309]">
                {HOTELS_SECTION_CONTENT.badge}
              </span>
            </div>

            <div>
              <h2
                className="font-display font-extrabold tracking-tight text-[#0B0B0E] mb-3"
                style={{ fontSize: 'clamp(1.55rem, 2.2vw + 0.45rem, 2.25rem)', lineHeight: 1.12 }}
              >
                <span
                  className="block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(90deg, #D97706 0%, #EA580C 58%, #DC2626 100%)',
                  }}
                >
                  {HOTELS_SECTION_CONTENT.titleHighlight}
                </span>
                <span className="block mt-1 text-[#0B0B0E]">{HOTELS_SECTION_CONTENT.titleRest}</span>
              </h2>

              <p className="font-sans text-sm text-[#3A3532] leading-relaxed">
                {HOTELS_SECTION_CONTENT.subtitle}
              </p>
            </div>

            <RolePointsGrid points={HOTELS_SECTION_CONTENT.points} variant="hotel" />

            {/* CTA Worker ubicado en la mitad del lado izquierdo */}
            <div className="pt-1 w-full sm:w-auto">
              <GlossyButton
                theme="worker"
                size="lg"
                onClick={() => navigateWithLoader(WORKERS_SECTION_CONTENT.ctaHref)}
                icon={
                  <ArrowRight
                    className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                }
              >
                {WORKERS_SECTION_CONTENT.ctaLabel}
              </GlossyButton>
            </div>
          </motion.div>

          {/* ── Centro: Carrusel fluido de 10 imágenes en diálogo con ambos lados ── */}
          <div className="lg:col-span-4 relative z-10 flex items-center justify-center mt-6 mb-16 sm:mt-8 sm:mb-24 lg:my-0 lg:-mx-16 xl:-mx-20">
            <PulseOrbit images={ORBIT_IMAGES} />
          </div>

          {/* ── Columna derecha: Workers + aviso +18 + CTA Hotel (inferior derecha) ── */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative z-20 flex flex-col items-start gap-5 pt-4 sm:pt-6 lg:pt-0"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 border border-orange-300/60 px-3.5 py-1">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E10600] animate-pulse" />
              <span className="font-mono text-[10px] font-semibold tracking-widest uppercase text-[#C2410C]">
                {WORKERS_SECTION_CONTENT.badge}
              </span>
            </div>

            <div>
              <h2
                className="font-display font-extrabold tracking-tight text-[#0B0B0E] mb-3"
                style={{ fontSize: 'clamp(1.55rem, 2.2vw + 0.45rem, 2.25rem)', lineHeight: 1.12 }}
              >
                <span
                  className="block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(90deg, #DC2626 0%, #EA580C 58%, #D97706 100%)',
                  }}
                >
                  {WORKERS_SECTION_CONTENT.titleHighlight}
                </span>
                <span className="block mt-1 text-[#0B0B0E]">{WORKERS_SECTION_CONTENT.titleRest}</span>
              </h2>

              <p className="font-sans text-sm text-[#3A3532] leading-relaxed">
                {WORKERS_SECTION_CONTENT.subtitle}
              </p>
            </div>

            <RolePointsGrid points={WORKERS_SECTION_CONTENT.points} variant="worker" />

            {WORKERS_SECTION_CONTENT.notice && (
              <div className="inline-flex items-start gap-2.5 rounded-2xl bg-amber-50/90 border border-amber-400/50 px-3.5 py-2.5 text-xs text-[#3A3532]">
                <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" strokeWidth={1.9} />
                <p className="font-sans leading-relaxed">{WORKERS_SECTION_CONTENT.notice}</p>
              </div>
            )}

            {/* CTA Hotel ubicado en la parte inferior derecha */}
            <div className="pt-1 w-full sm:w-auto lg:self-end">
              <GlossyButton
                theme="hotel"
                size="lg"
                onClick={() => navigateWithLoader(HOTELS_SECTION_CONTENT.ctaHref)}
                icon={
                  <ArrowRight
                    className="w-4 h-4 text-[#93C5FD] transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                }
              >
                {HOTELS_SECTION_CONTENT.ctaLabel}
              </GlossyButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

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
import type { RoleSectionContent, RoleSectionPoint } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useNavigateWithLoader } from '../../context/NavigationPreloaderContext';
import { Button } from '../ui/Button';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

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

export interface RoleShowcaseSectionProps {
  content: RoleSectionContent;
  /** Cuando es true, en escritorio la galería va a la izquierda y el texto a la derecha. */
  inverted?: boolean;
  variant: 'worker' | 'hotel';
}

export const RoleShowcaseSection: React.FC<RoleShowcaseSectionProps> = ({
  content,
  inverted = false,
  variant,
}) => {
  const reducedMotion = useReducedMotion();
  const { navigateWithLoader } = useNavigateWithLoader();

  const isHotel = variant === 'hotel';

  const orbGradient = isHotel
    ? 'radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(251,191,36,0.16) 50%, transparent 80%)'
    : 'radial-gradient(circle, rgba(239,68,68,0.34) 0%, rgba(249,115,22,0.20) 55%, transparent 80%)';

  return (
    <section
      id={content.id}
      className="relative py-16 sm:py-24 overflow-hidden"
    >
      {/* Orbe ambiental sutil */}
      <div
        aria-hidden="true"
        className={`absolute top-1/4 ${
          inverted ? '-left-32' : '-right-32'
        } w-96 h-96 rounded-full pointer-events-none -z-10 opacity-25 blur-[120px]`}
        style={{ background: orbGradient }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ── Columna de texto ───────────────────────────────── */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`lg:col-span-6 flex flex-col items-start ${
              inverted ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            {/* Badge superior */}
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5 border border-[#FBBF24]/25">
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  isHotel ? 'bg-[#FBBF24]' : 'bg-[#EF4444]'
                }`}
              />
              <span className="font-mono text-[10px] font-semibold tracking-widest uppercase text-[#FBBF24]">
                {content.badge}
              </span>
            </div>

            {/* Título */}
            <h2
              className="font-display font-extrabold tracking-tight text-[#F5F1EC] mb-4"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw + 0.45rem, 2.85rem)', lineHeight: 1.1 }}
            >
              <span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage: isHotel
                    ? 'linear-gradient(90deg, #FBBF24 0%, #F97316 60%, #EF4444 100%)'
                    : 'linear-gradient(90deg, #EF4444 0%, #F97316 58%, #FBBF24 100%)',
                }}
              >
                {content.titleHighlight}
              </span>
              <span className="block mt-1">{content.titleRest}</span>
            </h2>

            {/* Subtítulo */}
            <p className="font-sans text-base text-[#A89F98] leading-relaxed mb-7 max-w-xl">
              {content.subtitle}
            </p>

            {/* Grid 2x2 de puntos clave */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mb-7">
              {content.points.map((point) => {
                const Icon = POINT_ICON_MAP[point.icon];
                return (
                  <div
                    key={point.title}
                    className="glass rounded-2xl p-4 border border-white/10 hover:border-[#F97316]/35 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border border-[#FBBF24]/25"
                        style={{
                          background: isHotel
                            ? 'rgba(59,130,246,0.14)'
                            : 'rgba(249,115,22,0.14)',
                        }}
                      >
                        <Icon
                          className={`w-4 h-4 ${isHotel ? 'text-[#93C5FD]' : 'text-[#FBBF24]'}`}
                          strokeWidth={1.85}
                        />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-xs sm:text-[13px] text-[#F5F1EC] leading-snug">
                          {point.title}
                        </h3>
                        <p className="font-sans text-xs text-[#A89F98] leading-relaxed mt-1">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => navigateWithLoader(content.ctaHref)}
                className={`${
                  isHotel ? 'hotel-cta-sheen' : 'register-cta-sheen'
                } group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 min-h-[48px] font-display text-xs sm:text-sm font-bold tracking-wide text-[#F5F1EC] select-none cursor-pointer active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-2 ${
                  isHotel ? 'focus-visible:ring-[#60A5FA]' : 'focus-visible:ring-[#FF6A13]'
                } focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]`}
                style={{
                  background: 'transparent',
                  border: 'none',
                  overflow: 'hidden',
                  boxShadow: isHotel
                    ? '0 10px 24px -6px rgba(59,130,246,0.42)'
                    : '0 10px 24px -6px rgba(239,68,68,0.45)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '9999px',
                    background: isHotel
                      ? 'linear-gradient(180deg, #93C5FD 0%, #3B82F6 45%, #1D4ED8 100%)'
                      : 'linear-gradient(180deg, #FFB020 0%, #FF6A13 45%, #E10600 100%)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.45)',
                    zIndex: 0,
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '1.5px',
                    borderRadius: '9998px',
                    background: isHotel
                      ? 'linear-gradient(180deg, rgba(59,130,246,0.26) 0%, rgba(12,18,34,0.92) 52%, rgba(5,8,16,0.98) 100%)'
                      : 'linear-gradient(180deg, rgba(255,106,19,0.24) 0%, rgba(24,12,11,0.92) 52%, rgba(6,5,6,0.98) 100%)',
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
                    height: '55%',
                    borderRadius: '9998px 9998px 40% 40%',
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 42%, transparent 100%)',
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                />
                <span className="relative z-[4] inline-flex items-center gap-2">
                  <span>{content.ctaLabel}</span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                      isHotel ? 'text-[#93C5FD]' : 'text-white'
                    }`}
                    strokeWidth={2}
                  />
                </span>
              </button>

              {content.secondaryCtaLabel && content.secondaryCtaHref && (
                <Button
                  as="a"
                  href={content.secondaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                  iconPosition="left"
                  icon={<WhatsAppIcon size={16} className="text-[#4ADE80]" />}
                >
                  {content.secondaryCtaLabel}
                </Button>
              )}
            </div>

            {/* Aviso +18 / exclusividad */}
            {content.notice && (
              <div className="mt-5 inline-flex items-start gap-2.5 rounded-2xl bg-[#0B0B0E]/80 border border-[#FBBF24]/25 px-3.5 py-2.5 text-xs text-[#A89F98]">
                <ShieldAlert className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" strokeWidth={1.85} />
                <p className="font-sans leading-relaxed">{content.notice}</p>
              </div>
            )}
          </motion.div>

          {/* ── Columna de galería (2 imágenes verticales) ────── */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`lg:col-span-6 ${inverted ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 items-start">
              {content.images.map((image, idx) => (
                <figure
                  key={image.src}
                  className={`relative rounded-[26px] p-1.5 sm:p-2 bg-[#0B0B0E]/85 border border-white/15 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.9)] overflow-hidden ${
                    idx === 1 ? 'sm:translate-y-7' : ''
                  }`}
                >
                  <div className="relative w-full aspect-[9/15] rounded-[20px] overflow-hidden bg-[#0A0A0B]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      width="575"
                      height="1024"
                      className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(11,11,14,0.88) 0%, rgba(11,11,14,0.22) 38%, transparent 65%)',
                      }}
                    />
                    <figcaption className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 rounded-xl bg-[#0B0B0E]/80 backdrop-blur-md border border-[#FBBF24]/35 px-2.5 py-1.5">
                      <span className="block font-mono text-[10px] sm:text-[11px] font-medium text-[#F5F1EC] truncate">
                        {image.caption}
                      </span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

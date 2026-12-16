import React from 'react';
import { motion, type Variants } from 'motion/react';
import { COMPANY_INFO, CONTACT_CONTENT, APP_STORES } from '../../lib/constants';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { StoreIcon } from '../ui/StoreIcons';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SOCIAL_NETWORKS = [
  {
    id: 'facebook',
    name: 'Facebook',
    ariaLabel: 'Facebook de HOT COMPANY (próximamente)',
    glow: 'radial-gradient(circle at 50% 50%, rgba(24, 119, 242, 0.34), transparent 72%)',
    borderHover: 'hover:border-[#1877F2]/60 focus-visible:border-[#1877F2]/60',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_3px_8px_rgba(24,119,242,0.5)]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14.7 8.4H17.2V4.7H14.2C11.1 4.7 9.5 6.6 9.5 9.6V11.6H7V15.3H9.5V21.5H13.4V15.3H16.5L17.1 11.6H13.4V9.8C13.4 8.9 13.8 8.4 14.7 8.4Z"
          fill="#1877F2"
        />
      </svg>
    ),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    ariaLabel: 'Instagram de HOT COMPANY (próximamente)',
    glow: 'radial-gradient(circle at 50% 50%, rgba(255, 0, 105, 0.32), transparent 72%)',
    borderHover: 'hover:border-[#FF0069]/60 focus-visible:border-[#FF0069]/60',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_3px_8px_rgba(221,42,123,0.46)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ig-real-grad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD600" />
            <stop offset="28%" stopColor="#FF7A00" />
            <stop offset="58%" stopColor="#FF0069" />
            <stop offset="82%" stopColor="#D300C5" />
            <stop offset="100%" stopColor="#7638FA" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="18" height="18" rx="5.2" stroke="url(#ig-real-grad)" strokeWidth="2.2" />
        <circle cx="12" cy="12" r="4.2" stroke="url(#ig-real-grad)" strokeWidth="2.2" />
        <circle cx="17.3" cy="6.7" r="1.35" fill="#FF7A00" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    ariaLabel: 'TikTok de HOT COMPANY (próximamente)',
    glow: 'radial-gradient(circle at 50% 50%, rgba(37, 244, 238, 0.28), transparent 72%)',
    borderHover: 'hover:border-[#25F4EE]/55 focus-visible:border-[#25F4EE]/55',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_3px_8px_rgba(254,44,85,0.4)]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16.1 3.5C16.8 5.2 18.2 6.4 20 6.7V10C18.4 9.9 17 9.3 15.8 8.4V14.7C15.8 18.1 13.1 20.8 9.7 20.8C6.3 20.8 3.6 18.1 3.6 14.7C3.6 11.4 6.2 8.7 9.5 8.6V12C8 12.1 6.9 13.3 6.9 14.7C6.9 16.3 8.2 17.5 9.7 17.5C11.3 17.5 12.5 16.3 12.5 14.7V3.5H16.1Z"
          fill="#25F4EE"
          transform="translate(-0.85 -0.65)"
        />
        <path
          d="M16.1 3.5C16.8 5.2 18.2 6.4 20 6.7V10C18.4 9.9 17 9.3 15.8 8.4V14.7C15.8 18.1 13.1 20.8 9.7 20.8C6.3 20.8 3.6 18.1 3.6 14.7C3.6 11.4 6.2 8.7 9.5 8.6V12C8 12.1 6.9 13.3 6.9 14.7C6.9 16.3 8.2 17.5 9.7 17.5C11.3 17.5 12.5 16.3 12.5 14.7V3.5H16.1Z"
          fill="#FE2C55"
          transform="translate(0.85 0.65)"
        />
        <path
          d="M16.1 3.5C16.8 5.2 18.2 6.4 20 6.7V10C18.4 9.9 17 9.3 15.8 8.4V14.7C15.8 18.1 13.1 20.8 9.7 20.8C6.3 20.8 3.6 18.1 3.6 14.7C3.6 11.4 6.2 8.7 9.5 8.6V12C8 12.1 6.9 13.3 6.9 14.7C6.9 16.3 8.2 17.5 9.7 17.5C11.3 17.5 12.5 16.3 12.5 14.7V3.5H16.1Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
] as const;

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const REDUCED_VARIANTS: Variants = {
  hidden: { opacity: 1, x: 0, y: 0, scale: 1 },
  visible: { opacity: 1, x: 0, y: 0, scale: 1 },
};

const STORE_CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT_EXPO },
  },
};

const APPLE_STORE_VARIANTS: Variants = {
  hidden: { opacity: 0, x: 44, scale: 0.94 },
  visible: {
    opacity: [0, 1, 1],
    x: [44, 44, 0],
    scale: [0.94, 1.03, 1],
    transition: {
      duration: 0.95,
      times: [0, 0.42, 1],
      ease: EASE_OUT_EXPO,
    },
  },
};

const SECONDARY_STORE_VARIANTS = (index: number): Variants => ({
  hidden: { opacity: 0, x: 26, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: 0.52 + (index - 1) * 0.16,
      ease: EASE_OUT_EXPO,
    },
  },
});

const RISE_FROM_BELOW_VARIANTS = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_OUT_EXPO,
    },
  },
});

const SOCIAL_ICON_VARIANTS = (index: number): Variants => ({
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: 0.65 + index * 0.08,
      ease: EASE_OUT_EXPO,
    },
  },
});

export const Contact: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section id="contacto" className="relative bg-[#000000] py-20 sm:py-28 overflow-hidden">
      {/* Ambient gradient orbs for clean glass refraction on pure black */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/4 w-[420px] h-[420px] rounded-full pointer-events-none opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.20) 0%, rgba(148,163,184,0.12) 48%, transparent 75%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-4 right-1/5 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-[135px]"
        style={{ background: 'radial-gradient(circle, #25D366 0%, rgba(16,185,129,0.35) 50%, transparent 78%)' }}
      />

      {/* Logo empresarial (estilo preloader): trayectoria a 3 bandas (~11.5s) con acelerón de giro en cada rebote */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
        style={{ isolation: 'isolate' }}
      >
        <motion.div
          initial={
            reducedMotion
              ? { opacity: 0.12, x: '0vw', y: 0, rotate: 0, scale: 1 }
              : { opacity: 0, x: '0vw', y: 20, rotate: 0, scale: 0.92 }
          }
          whileInView={
            reducedMotion
              ? { opacity: 0.12, x: '0vw', y: 0, rotate: 0, scale: 1 }
              : {
                  opacity: [0, 0.56, 0.54, 0.54, 0.50, 0.48, 0.42, 0.38, 0.18, 0],
                  x: ['0vw', '-5vw', '-22vw', '-17vw', '38vw', '31vw', '-10vw', '-16vw', '-34vw', '-40vw'],
                  y: [20, -18, -148, -125, 28, 48, 148, 118, -30, -65],
                  rotate: [0, 20, 95, 315, 405, 645, 730, 960, 1030, 1080],
                  scale: [0.92, 1, 1, 1.08, 1, 1.08, 0.98, 1.06, 0.94, 0.88],
                }
          }
          viewport={{ once: true, amount: 'some' }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: 11.5,
                  times: [0, 0.05, 0.21, 0.25, 0.47, 0.51, 0.72, 0.76, 0.9, 1],
                  ease: 'linear',
                }
          }
          className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl flex items-center justify-center glass border border-white/20"
          style={{
            boxShadow:
              '0 0 50px rgba(225,6,0,0.42), 0 0 25px rgba(255,106,19,0.32), inset 0 1px 1px rgba(255,255,255,0.35)',
          }}
        >
          <img
            src="/brand/logo.webp"
            alt=""
            aria-hidden="true"
            width={112}
            height={112}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain select-none"
            style={{
              mixBlendMode: 'screen',
              transform: 'scale(1.08)',
            }}
          />
        </motion.div>
      </div>

      <motion.div
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6"
      >
        {/* Bloque superior: Secuencia de tiendas — primero aparece iOS y se recoge a la izquierda, seguido de las demás tiendas */}
        <motion.div
          variants={reducedMotion ? REDUCED_VARIANTS : STORE_CARD_VARIANTS}
          className="relative overflow-hidden rounded-[28px] p-6 sm:p-7 flex flex-col gap-5 border border-white/[0.24]"
          style={{
            background:
              'linear-gradient(150deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.095) 100%)',
            backdropFilter: 'blur(32px) saturate(210%)',
            WebkitBackdropFilter: 'blur(32px) saturate(210%)',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.38), inset 0 -1px 0 rgba(255,255,255,0.08), 0 24px 60px -20px rgba(0,0,0,0.9)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/[0.09] to-transparent"
          />
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h3 className="font-display font-semibold text-sm text-[#F5F1EC] uppercase tracking-wider">
              Descarga nuestra app
            </h3>
            <span className="font-mono text-[10px] text-[#A89F98] uppercase tracking-wider">
              iOS · Android · Huawei
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {APP_STORES.map((store, index) => {
              const storeVariants = reducedMotion
                ? REDUCED_VARIANTS
                : store.id === 'appstore'
                  ? APPLE_STORE_VARIANTS
                  : SECONDARY_STORE_VARIANTS(index);

              return (
                <motion.a
                  key={store.name}
                  variants={storeVariants}
                  href={store.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={store.ariaLabel}
                  className="store-btn-sheen relative rounded-2xl px-4 py-3.5 flex items-center justify-center sm:justify-start gap-3 select-none hover:-translate-y-0.5 active:scale-[0.98] transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13]"
                  style={{
                    position: 'relative',
                    background: 'transparent',
                    border: 'none',
                    overflow: 'hidden',
                    boxShadow: '0 8px 20px -8px rgba(0,0,0,0.85)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '16px',
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0.18) 100%)',
                      zIndex: 0,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: '1px',
                      borderRadius: '15px',
                      background:
                        'linear-gradient(180deg, rgba(32,32,36,0.90) 0%, rgba(14,14,17,0.95) 52%, rgba(6,6,8,0.98) 100%)',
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
                      borderRadius: '15px 15px 40% 40%',
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 45%, transparent 100%)',
                      pointerEvents: 'none',
                      zIndex: 2,
                    }}
                  />
                  <span
                    style={{
                      position: 'relative',
                      zIndex: 4,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <StoreIcon
                      storeId={store.id}
                      size={24}
                      className={store.id === 'appstore' ? 'shrink-0 text-[#F5F1EC]' : 'shrink-0'}
                    />
                    <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
                      <span
                        style={{
                          fontSize: '9px',
                          fontWeight: 500,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: 'rgba(245,241,236,0.65)',
                        }}
                      >
                        {store.eyebrow}
                      </span>
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: '#F5F1EC',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {store.name}
                      </span>
                    </span>
                  </span>
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* Bloque inferior: Desde abajo aparecen redes sociales y WhatsApp */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Redes sociales — Negro glass limpio con hover suave */}
          <motion.div
            variants={reducedMotion ? REDUCED_VARIANTS : RISE_FROM_BELOW_VARIANTS(0.62)}
            className="relative overflow-hidden rounded-[28px] p-6 flex flex-col justify-center gap-5 border border-white/[0.16]"
            style={{
              background:
                'linear-gradient(150deg, rgba(16,16,20,0.78) 0%, rgba(7,7,10,0.88) 55%, rgba(12,12,16,0.82) 100%)',
              backdropFilter: 'blur(32px) saturate(180%)',
              WebkitBackdropFilter: 'blur(32px) saturate(180%)',
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.24), inset 0 -1px 0 rgba(255,255,255,0.05), 0 24px 60px -20px rgba(0,0,0,0.92)',
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.05] to-transparent"
            />
            <div className="relative z-10">
              <h3 className="font-display font-semibold text-sm text-[#F5F1EC] uppercase tracking-wider">
                Redes sociales
              </h3>
              <p className="font-sans text-xs text-[#A89F98] mt-1">
                Canales oficiales de la red
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-5 w-full py-2">
              {SOCIAL_NETWORKS.map((social, idx) => (
                <motion.button
                  key={social.id}
                  type="button"
                  onClick={(e) => e.preventDefault()}
                  aria-label={social.ariaLabel}
                  title={social.name}
                  variants={reducedMotion ? REDUCED_VARIANTS : SOCIAL_ICON_VARIANTS(idx)}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { scale: 1.05 }
                  }
                  whileFocus={
                    reducedMotion
                      ? undefined
                      : { scale: 1.04 }
                  }
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className={`group relative w-14 h-14 sm:w-[62px] sm:h-[62px] rounded-[18px] overflow-hidden inline-flex items-center justify-center border border-white/[0.16] ${social.borderHover} select-none cursor-pointer transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60`}
                  style={{
                    background:
                      'linear-gradient(155deg, rgba(22,22,26,0.88) 0%, rgba(9,9,12,0.94) 60%, rgba(15,15,19,0.90) 100%)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    boxShadow:
                      '0 10px 24px -10px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.22)',
                  }}
                >
                  {/* Brillo reactivo por marca */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                    style={{ background: social.glow }}
                  />
                  {/* Reflejo especular superior limpio */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-1.5 top-0.5 h-[42%] rounded-t-[14px] bg-gradient-to-b from-white/[0.14] to-transparent"
                  />
                  <span className="relative z-10 flex items-center justify-center transition-transform duration-200 ease-out group-hover:scale-105">
                    {social.icon}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Hablar por WhatsApp — Glass verde sutil */}
          <motion.a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variants={reducedMotion ? REDUCED_VARIANTS : RISE_FROM_BELOW_VARIANTS(0.74)}
            className="relative overflow-hidden rounded-[28px] p-6 flex items-center gap-4 group border border-[#25D366]/35 hover:border-[#25D366]/60 hover:scale-[1.01] transition-[transform,border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            style={{
              background:
                'linear-gradient(150deg, rgba(37,211,102,0.17) 0%, rgba(16,185,129,0.06) 48%, rgba(37,211,102,0.11) 100%)',
              backdropFilter: 'blur(32px) saturate(210%)',
              WebkitBackdropFilter: 'blur(32px) saturate(210%)',
              boxShadow:
                'inset 0 1px 0 rgba(134,239,172,0.42), inset 0 -1px 0 rgba(134,239,172,0.10), 0 24px 56px -20px rgba(37,211,102,0.26)',
            }}
            aria-label="Hablar por WhatsApp con HOT COMPANY"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#86EFAC]/55 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#25D366]/[0.10] to-transparent"
            />
            <div
              className="relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(37, 211, 102, 0.18)', border: '1px solid rgba(37,211,102,0.40)' }}
            >
              <WhatsAppIcon size={24} className="text-[#4ADE80]" />
            </div>
            <div className="relative z-10 flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-display font-semibold text-[#F5F1EC] text-base">Hablar por WhatsApp</span>
                <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse shrink-0" aria-hidden="true" />
              </div>
              <p className="font-sans text-sm text-[#A89F98]">{CONTACT_CONTENT.whatsappLabel}</p>
              <p className="font-sans text-xs text-[#A89F98]/75 mt-1">{CONTACT_CONTENT.whatsappNote}</p>
            </div>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

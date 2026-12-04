import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO, CONTACT_CONTENT } from '../../lib/constants';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { AppStoreIcon, GooglePlayIcon, AppGalleryIcon } from '../ui/StoreIcons';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const APP_STORES = [
  {
    eyebrow: 'Download on the',
    name: 'App Store',
    href: 'https://www.apple.com/app-store/',
    ariaLabel: 'Descargar en App Store',
    icon: <AppStoreIcon size={24} className="shrink-0 text-[#F5F1EC]" />,
  },
  {
    eyebrow: 'GET IT ON',
    name: 'Google Play',
    href: 'https://play.google.com/store',
    ariaLabel: 'Descargar en Google Play',
    icon: <GooglePlayIcon size={24} className="shrink-0" />,
  },
  {
    eyebrow: 'AVAILABLE ON',
    name: 'AppGallery',
    href: 'https://appgallery.huawei.com/',
    ariaLabel: 'Descargar en Huawei AppGallery',
    icon: <AppGalleryIcon size={24} className="shrink-0" />,
  },
] as const;

const SOCIAL_NETWORKS = [
  {
    id: 'facebook',
    name: 'Facebook',
    ariaLabel: 'Facebook de HOT COMPANY (próximamente)',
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

export const Contact: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section id="contacto" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Ambient gradient orbs for glass depth */}
      <div
        aria-hidden="true"
        className="absolute top-20 -left-28 w-96 h-96 rounded-full pointer-events-none -z-10 opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #E10600 0%, #FFB020 60%, transparent 80%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 -right-28 w-96 h-96 rounded-full pointer-events-none -z-10 opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF6A13 0%, #FFB020 50%, transparent 80%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Columna izquierda: Contacto directo (intacto) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass rounded-[28px] p-6 flex flex-col justify-center gap-5 h-full"
          >
            <h3 className="font-display font-semibold text-sm text-[#F5F1EC] uppercase tracking-wider">
              Contacto directo
            </h3>

            <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-4 group focus-visible:outline-none">
              <div className="w-10 h-10 rounded-xl glass-tint-warm flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#FF6A13]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#A89F98] uppercase tracking-wider">Correo</p>
                <p className="font-sans text-sm text-[#F5F1EC] group-hover:text-[#FFB020] transition-colors">
                  {COMPANY_INFO.email}
                </p>
              </div>
            </a>

            <a href={COMPANY_INFO.phoneHref} className="flex items-center gap-4 group focus-visible:outline-none">
              <div className="w-10 h-10 rounded-xl glass-tint-warm flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#E10600]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#A89F98] uppercase tracking-wider">Teléfono</p>
                <p className="font-sans text-sm text-[#F5F1EC] group-hover:text-[#FFB020] transition-colors">
                  {COMPANY_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl glass-tint-warm flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#FFB020]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#A89F98] uppercase tracking-wider">Ubicación</p>
                <p className="font-sans text-sm text-[#F5F1EC]">
                  {COMPANY_INFO.city}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Columna derecha: Distribución en 3 cartas */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Carta 1: Redes sociales (Facebook, Instagram y TikTok en negro glassy con logos a color real) */}
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="glass rounded-[28px] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-display font-semibold text-sm text-[#F5F1EC] uppercase tracking-wider">
                    Redes sociales
                  </h3>
                  <p className="font-sans text-xs text-[#A89F98] mt-1">
                    Canales oficiales de la red
                  </p>
                </div>

                <div
                  className="flex items-center justify-center gap-4 sm:gap-5 w-full py-1"
                  style={{ perspective: '700px' }}
                >
                  {SOCIAL_NETWORKS.map((social) => (
                    <motion.button
                      key={social.id}
                      type="button"
                      onClick={(e) => e.preventDefault()}
                      aria-label={social.ariaLabel}
                      title={social.name}
                      whileHover={
                        reducedMotion
                          ? undefined
                          : { y: -5, rotateX: 14, rotateY: -10, scale: 1.08 }
                      }
                      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                      className="group relative w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full inline-flex items-center justify-center border border-white/[0.18] hover:border-[#FF6A13]/45 backdrop-blur-xl select-none cursor-pointer transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13]"
                      style={{
                        transformStyle: 'preserve-3d',
                        background:
                          'linear-gradient(160deg, rgba(36,27,25,0.92) 0%, rgba(14,13,16,0.96) 55%, rgba(7,7,9,0.99) 100%)',
                        boxShadow:
                          '0 12px 24px -10px rgba(0,0,0,0.9), inset 0 1.5px 0 rgba(255,255,255,0.26), inset 0 -3px 6px rgba(0,0,0,0.68)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-2 top-0.5 h-[44%] rounded-t-full bg-gradient-to-b from-white/[0.20] to-transparent"
                      />
                      <span
                        className="relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                        style={{ transform: 'translateZ(10px)' }}
                      >
                        {social.icon}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Carta 2: Hablar por WhatsApp */}
              <motion.a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-tint-warm rounded-[28px] p-6 flex items-start gap-4 group hover:scale-[1.01] transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13]"
                aria-label="Hablar por WhatsApp con HOT COMPANY"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(37, 211, 102, 0.15)', border: '1px solid rgba(37,211,102,0.35)' }}
                >
                  <WhatsAppIcon size={24} className="text-[#4ADE80]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-display font-semibold text-[#F5F1EC] text-base">Hablar por WhatsApp</span>
                    <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse shrink-0" aria-hidden="true" />
                  </div>
                  <p className="font-sans text-sm text-[#A89F98]">{CONTACT_CONTENT.whatsappLabel}</p>
                  <p className="font-sans text-xs text-[#A89F98]/70 mt-1">{CONTACT_CONTENT.whatsappNote}</p>
                </div>
              </motion.a>
            </div>

            {/* Carta 3: Descarga nuestra app con las 3 tiendas */}
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="glass rounded-[28px] p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h3 className="font-display font-semibold text-sm text-[#F5F1EC] uppercase tracking-wider">
                  Descarga nuestra app
                </h3>
                <span className="font-mono text-[10px] text-[#A89F98] uppercase tracking-wider">
                  iOS · Android · Huawei
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {APP_STORES.map((store) => (
                  <a
                    key={store.name}
                    href={store.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={store.ariaLabel}
                    className="store-btn-sheen relative rounded-2xl px-4 py-3 flex items-center justify-center sm:justify-start gap-3 select-none hover:-translate-y-0.5 active:scale-[0.98] transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13]"
                    style={{
                      position: 'relative',
                      background: 'transparent',
                      border: 'none',
                      overflow: 'hidden',
                      boxShadow: '0 8px 20px -8px rgba(0,0,0,0.75)',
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
                      {store.icon}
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
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

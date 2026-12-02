import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, FOOTER_LINKS } from '../../lib/constants';
import { GlossyButton } from '../ui/GlossyButton';
import { scrollToSectionAnchor, scrollToTop } from '../../lib/scroll';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <footer className="relative border-t border-white/[0.08] pt-12 pb-10 overflow-hidden">
      {/* Glass top strip con resplandor */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#E10600] via-[#FF6A13] to-[#FFB020] opacity-80 shadow-[0_0_15px_rgba(255,106,19,0.5)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.07]">
          {/* Brand column */}
          <div className="md:col-span-6 flex flex-col">
            <div className="flex items-center gap-3.5 mb-5">
              <div
                className="w-11 h-11 rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0 glass border border-white/14"
                style={{ boxShadow: '0 0 16px rgba(225,6,0,0.35)' }}
              >
                <img
                  src="/brand/logo.jpeg"
                  alt="HOT COMPANY logo"
                  className="w-full h-full object-contain"
                  style={{ mixBlendMode: 'screen', transform: 'scale(1.08)' }}
                />
              </div>
              <div>
                <h3 className="font-display font-semibold text-base tracking-[0.18em] text-[#F5F1EC] uppercase">Hot Company</h3>
                <p className="font-mono text-[9px] text-[#FF6A13] tracking-widest">S.A.S.</p>
              </div>
            </div>

            <p className="font-sans text-sm text-[#A89F98] leading-relaxed max-w-sm mb-6">
              Plataforma privada y tecnología digital para conectar usuarios, prestadores independientes y hoteles aliados bajo un entorno seguro y confiable en Colombia.
            </p>

            <div className="flex flex-col gap-2.5 text-xs text-[#A89F98]">
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#FF6A13] flex-shrink-0" strokeWidth={1.5} />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">{COMPANY_INFO.email}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#E10600] flex-shrink-0" strokeWidth={1.5} />
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors">{COMPANY_INFO.phoneDisplay}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#FFB020] flex-shrink-0" strokeWidth={1.5} />
                <span>{COMPANY_INFO.city}</span>
              </div>
            </div>
          </div>

          {/* Platform */}
          <div className="md:col-span-3">
            <h4 className="font-display text-[11px] font-semibold text-[#F5F1EC] uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A13]" />
              Plataforma
            </h4>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_LINKS.plataforma.map((link) => {
                const isAnchor = link.href.startsWith('#');
                const targetHref = isAnchor ? `/${link.href}` : link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={targetHref}
                      onClick={(e) => {
                        if (!isAnchor) return;
                        e.preventDefault();
                        scrollToSectionAnchor(link.href, { pathname, navigate });
                      }}
                      className="font-sans text-sm text-[#A89F98] hover:text-[#FFB020] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h4 className="font-display text-[11px] font-semibold text-[#F5F1EC] uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FFB020]" strokeWidth={1.5} />
              Legal +18
            </h4>

            {/* No-intermediation notice */}
            <div id="aviso-legal" className="glass rounded-xl p-3.5 mb-4">
              <p className="font-sans text-[11px] text-[#A89F98] leading-relaxed mb-2">
                Plataforma dirigida exclusivamente a mayores de 18 años.
              </p>
              <p className="font-sans text-[11px] text-[#A89F98] leading-relaxed">
                <span className="text-[#FFB020] font-semibold">Aviso:</span> El acuerdo y pago se realizan
                directamente entre las partes. La plataforma no intermedia en cobros.
              </p>
            </div>

            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('/') ? (
                    <Link to={link.href} className="font-sans text-xs text-[#A89F98]/80 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="font-sans text-xs text-[#A89F98]/80 hover:text-white transition-colors">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A89F98]/70">
          <span>© {currentYear} {COMPANY_INFO.name} · Todos los derechos reservados · <a href="/Alejandro_Rodriguez/" aria-label="Ir a la landing de diseño y desarrollo" className="hover:text-[#FFB020] transition-colors">Diseño y Desarrollo</a></span>
          <GlossyButton
            onClick={() => scrollToTop()}
            aria-label="Volver arriba"
            theme="neutral"
            size="sm"
            icon={<ArrowUp className="w-3.5 h-3.5 text-[#F5F1EC]" strokeWidth={1.75} />}
            iconPosition="right"
          >
            Volver arriba
          </GlossyButton>
        </div>
      </div>
    </footer>
  );
};

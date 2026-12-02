import React from 'react';

export type GlossyButtonTheme = 'worker' | 'hotel' | 'neutral';
export type GlossyButtonSize = 'sm' | 'md' | 'lg';

interface ThemePalette {
  sheenClass: string;
  outerShadow: string;
  ringGradient: string;
  ringInsetHighlight: string;
  ringInsetPx: string;
  fillGradient: string;
  highlightGradient: string;
  focusRing: string;
}

const GLOSSY_THEMES: Record<GlossyButtonTheme, ThemePalette> = {
  worker: {
    sheenClass: 'register-cta-sheen',
    outerShadow: '0 8px 18px -4px rgba(255,106,19,0.38)',
    ringGradient: 'linear-gradient(180deg, #FFB020 0%, #FF6A13 45%, #E10600 100%)',
    ringInsetHighlight: 'inset 0 1px 0 rgba(255,255,255,0.45)',
    ringInsetPx: '1.5px',
    fillGradient:
      'linear-gradient(180deg, rgba(255,106,19,0.24) 0%, rgba(24,12,11,0.92) 52%, rgba(6,5,6,0.98) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 42%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#FF6A13]',
  },
  hotel: {
    sheenClass: 'hotel-cta-sheen',
    outerShadow: '0 8px 18px -4px rgba(59,130,246,0.38)',
    ringGradient: 'linear-gradient(180deg, #93C5FD 0%, #3B82F6 45%, #1D4ED8 100%)',
    ringInsetHighlight: 'inset 0 1px 0 rgba(255,255,255,0.45)',
    ringInsetPx: '1.5px',
    fillGradient:
      'linear-gradient(180deg, rgba(59,130,246,0.26) 0%, rgba(12,18,34,0.92) 52%, rgba(5,8,16,0.98) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(191,219,254,0.10) 42%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#60A5FA]',
  },
  neutral: {
    sheenClass: 'store-btn-sheen',
    outerShadow: '0 8px 20px -8px rgba(0,0,0,0.75)',
    ringGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0.18) 100%)',
    ringInsetHighlight: 'inset 0 1px 0 rgba(255,255,255,0.22)',
    ringInsetPx: '1px',
    fillGradient:
      'linear-gradient(180deg, rgba(34,34,40,0.90) 0%, rgba(14,14,17,0.95) 52%, rgba(6,6,8,0.98) 100%)',
    highlightGradient:
      'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 45%, transparent 100%)',
    focusRing: 'focus-visible:ring-[#FF6A13]',
  },
};

const SIZE_CLASSES: Record<GlossyButtonSize, string> = {
  sm: 'px-4 py-2 min-h-[36px] text-xs gap-1.5',
  md: 'px-6 py-3 min-h-[44px] text-xs sm:text-sm gap-2',
  lg: 'px-7 py-3.5 min-h-[50px] text-sm sm:text-base gap-2.5',
};

export interface GlossyButtonProps {
  theme?: GlossyButtonTheme;
  size?: GlossyButtonSize;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  children: React.ReactNode;
}

/**
 * Botón estático con acabado full-glossy de 4 capas (anillo cristalino/neutro,
 * fondo de alto contraste, reflejo convexo superior y barrido sheen en hover),
 * sin animación de latido ni trama de puntos.
 */
export const GlossyButton: React.FC<GlossyButtonProps> = ({
  theme = 'worker',
  size = 'md',
  as = 'button',
  href,
  target,
  rel,
  type = 'button',
  icon,
  iconPosition = 'right',
  fullWidth = false,
  disabled = false,
  className = '',
  'aria-label': ariaLabel,
  onClick,
  children,
}) => {
  const palette = GLOSSY_THEMES[theme];
  const isAnchor = as === 'a' || Boolean(href);

  const sharedClassName = `${palette.sheenClass} group relative inline-flex items-center justify-center font-display font-bold tracking-wide text-[#F5F1EC] select-none cursor-pointer active:scale-[0.98] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 ${palette.focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B] ${
    fullWidth ? 'w-full' : ''
  } ${disabled ? 'opacity-50 pointer-events-none cursor-not-allowed' : ''} ${SIZE_CLASSES[size]} ${className}`.trim();

  const sharedStyle: React.CSSProperties = {
    position: 'relative',
    background: 'transparent',
    border: 'none',
    borderRadius: '9999px',
    overflow: 'hidden',
    boxShadow: palette.outerShadow,
  };

  const innerContent = (
    <>
      {/* z-index 0: Anillo exterior cristalino o neutro */}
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
      {/* z-index 1: Relleno interior con alto contraste vertical */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: palette.ringInsetPx,
          borderRadius: '9998px',
          background: palette.fillGradient,
          zIndex: 1,
        }}
      />
      {/* z-index 2: Reflejo glossy convexo superior */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: palette.ringInsetPx,
          left: palette.ringInsetPx,
          right: palette.ringInsetPx,
          height: '55%',
          borderRadius: '9998px 9998px 40% 40%',
          background: palette.highlightGradient,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      {/* z-index 4: Contenido por encima del sheen (z-index 3) */}
      <span className="relative z-[4] inline-flex items-center justify-center gap-2">
        {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      </span>
    </>
  );

  if (isAnchor) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        className={sharedClassName}
        style={sharedStyle}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      className={sharedClassName}
      style={sharedStyle}
    >
      {innerContent}
    </button>
  );
};

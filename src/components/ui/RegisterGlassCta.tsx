import React from 'react';
import { motion } from 'motion/react';
import { UserPlus } from 'lucide-react';

export interface RegisterGlassCtaProps {
  onClick: () => void;
  heartbeatActive: boolean;
  fullWidth?: boolean;
  /** Texto del botón. Por defecto "Regístrate hoy". */
  label?: string;
  /** Ícono renderizado a la izquierda del texto. Por defecto UserPlus. */
  icon?: React.ReactNode;
}

export const RegisterGlassCta: React.FC<RegisterGlassCtaProps> = ({
  onClick,
  heartbeatActive,
  fullWidth = false,
  label = 'Regístrate hoy',
  icon,
}) => {
  const peakScale = fullWidth ? 1.018 : 1.04;
  const resolvedIcon = icon ?? (
    <UserPlus className="w-4 h-4 shrink-0" strokeWidth={1.5} />
  );

  return (
    <motion.div
      animate={
        heartbeatActive
          ? {
              scale: [1, peakScale, 1, peakScale, 1, 1],
            }
          : undefined
      }
      transition={
        heartbeatActive
          ? {
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
              times: [0, 0.10, 0.18, 0.28, 0.36, 1],
            }
          : undefined
      }
      style={{
        position: 'relative',
        borderRadius: '9999px',
        width: fullWidth ? '100%' : undefined,
        boxShadow: '0 8px 16px -4px rgba(255,106,19,0.38)',
      }}
    >
      {/* Halo GPU-composited (solo opacity) para evitar repaints de boxShadow en bucle */}
      {heartbeatActive && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [0, 0.85, 0.25, 1, 0, 0] }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.10, 0.18, 0.28, 0.36, 1],
          }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '9999px',
            pointerEvents: 'none',
            boxShadow: '0 0 12px rgba(255,106,19,0.42), 0 0 8px rgba(225,6,0,0.28)',
          }}
        />
      )}
      {/*
        Capas del botón "full glossy" (orden explícito de z-index):
        - z-index 0: span-ring (borde de cristal de 1.5px con gradiente de marca)
        - z-index 1: span-fill (fondo vertical con alto contraste arriba/abajo)
        - z-index 2: span-highlight (brillo convexo superior 55% altura)
        - z-index 3: .register-cta-sheen::after (barrido diagonal en hover/touch)
        - z-index 4: span-content (ícono + texto)
      */}
      <button
        type="button"
        onClick={onClick}
        className={`register-cta-sheen relative flex items-center justify-center font-sans font-medium tracking-wide text-[#F5F1EC] select-none cursor-pointer active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B] ${
          fullWidth
            ? 'w-full gap-2 px-6 py-3 text-sm'
            : 'gap-1.5 px-4 py-2 text-xs'
        }`}
        style={{
          position: 'relative',
          background: 'transparent',
          border: 'none',
          borderRadius: '9999px',
          minHeight: fullWidth ? '44px' : '36px',
          overflow: 'hidden',
        }}
      >
        {/* z-index 0: Anillo de borde cristalino de 1.5px */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '0',
            borderRadius: '9999px',
            background: 'linear-gradient(180deg, #FFB020 0%, #FF6A13 45%, #E10600 100%)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.45)',
            zIndex: 0,
          }}
        />
        {/* z-index 1: Fondo interior con alto contraste vertical */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '1.5px',
            borderRadius: '9998px',
            background:
              'linear-gradient(180deg, rgba(255,106,19,0.22) 0%, rgba(22,12,11,0.90) 52%, rgba(6,5,6,0.98) 100%)',
            zIndex: 1,
          }}
        />
        {/* z-index 2: Highlight glossy superior (efecto cápsula convexa) */}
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
        {/* z-index 4: Contenido encima del sheen (z-index 3) */}
        <span
          style={{
            position: 'relative',
            zIndex: 4,
            display: 'flex',
            alignItems: 'center',
            gap: fullWidth ? '8px' : '6px',
          }}
        >
          {resolvedIcon}
          <span>{label}</span>
        </span>
      </button>
    </motion.div>
  );
};

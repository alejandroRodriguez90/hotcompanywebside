import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Building2, User } from 'lucide-react';
import type { OrbitImage } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface PulseOrbitProps {
  images: OrbitImage[];
  onImageClick?: (image: OrbitImage, index: number) => void;
  className?: string;
}

const ORBIT_SPEED_RAD_PER_SEC = 0.2;
const DRAG_SENSITIVITY = 0.0065;
const CLICK_DRAG_THRESHOLD_PX = 6;

export const PulseOrbit: React.FC<PulseOrbitProps> = ({
  images,
  onImageClick,
  className = '',
}) => {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [rotation, setRotation] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(
    typeof document === 'undefined' ? true : document.visibilityState === 'visible',
  );
  const [bounds, setBounds] = useState({ width: 360, height: 440 });
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [activeId, setActiveId] = useState<string | null>(null);

  const dragStartXRef = useRef(0);
  const dragStartRotationRef = useRef(0);
  const totalDragPxRef = useRef(0);
  const activePointerIdRef = useRef<number | null>(null);

  // Medición responsiva del contenedor para escalar los radios de la elipse sin desbordes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBounds({ width: rect.width, height: rect.height });
      }
    };

    updateSize();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pausa automática cuando la órbita sale del viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pausa automática cuando la pestaña queda oculta
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Bucle de rotación suave (deshabilitado bajo prefers-reduced-motion)
  useEffect(() => {
    if (reducedMotion || isPaused || isDragging || !isInViewport || !isTabVisible) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      setRotation((prev) => (prev + dt * ORBIT_SPEED_RAD_PER_SEC) % (Math.PI * 2));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isDragging, isInViewport, isPaused, isTabVisible, reducedMotion]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      activePointerIdRef.current = e.pointerId;
      dragStartXRef.current = e.clientX;
      dragStartRotationRef.current = rotation;
      totalDragPxRef.current = 0;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignora si el puntero ya no está activo
      }
    },
    [rotation],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging || activePointerIdRef.current !== e.pointerId) return;
      const deltaX = e.clientX - dragStartXRef.current;
      totalDragPxRef.current = Math.max(totalDragPxRef.current, Math.abs(deltaX));
      setRotation(dragStartRotationRef.current + deltaX * DRAG_SENSITIVITY);
    },
    [isDragging],
  );

  const endDrag = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignora si no había captura
    }
  }, []);

  const handleCardClick = useCallback(
    (image: OrbitImage, index: number) => {
      if (totalDragPxRef.current > CLICK_DRAG_THRESHOLD_PX) return;
      setIsPaused((prev) => !prev);
      onImageClick?.(image, index);
    },
    [onImageClick],
  );

  const handleImageError = useCallback((id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const count = images.length || 1;
  const isCompactViewport = bounds.width < 640;
  const cardWidth = Math.max(130, Math.min(238, bounds.width * 0.44));
  const cardHeight = Math.round(cardWidth * 1.42);
  const rx = isCompactViewport
    ? Math.max(96, bounds.width * 0.36)
    : Math.max(122, bounds.width * 0.48);
  const ry = bounds.height < 620
    ? Math.max(116, bounds.height * 0.28)
    : Math.max(140, bounds.height * 0.35);

  // Identifica la tarjeta más frontal para mostrar su micro-etiqueta editorial
  let frontIndex = 0;
  let maxSin = -Infinity;
  for (let i = 0; i < count; i += 1) {
    const s = Math.sin((i / count) * Math.PI * 2 + rotation);
    if (s > maxSin) {
      maxSin = s;
      frontIndex = i;
    }
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      role="region"
      aria-label="Carrusel orbital de Workers y Hoteles aliados"
      className={`relative w-full h-[500px] sm:h-[580px] lg:h-[680px] xl:h-[730px] select-none touch-pan-y cursor-grab active:cursor-grabbing overflow-visible ${className}`}
    >
      {/* Flujo curvo 3D sin rieles ni núcleo central */}
      {images.map((image, idx) => {
        const angle = (idx / count) * Math.PI * 2 + rotation;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        // depth: 0 (lejano/trasero) -> 1 (cercano/protagonista)
        const depth = Math.pow((sinA + 1) / 2, 1.1);

        // Atenuación suave y progresiva al cruzar cerca de las zonas de lectura laterales
        const lateralProximity = Math.max(0, (Math.abs(cosA) - 0.46) / 0.54);
        const lateralFade = 1 - lateralProximity * 0.72;

        // Trayectoria curva única (onda elíptica orgánica)
        const x = cosA * rx;
        const y = sinA * ry + Math.sin(angle * 2) * (ry * 0.16);
        const scale = 0.58 + depth * 0.68;
        const opacity = (0.36 + depth * 0.64) * lateralFade;
        const blurPx = reducedMotion ? 0 : Math.max(0, (1 - depth) * 2.2);
        const zIndex = Math.round(5 + depth * 28);
        const tiltDeg = reducedMotion ? 0 : cosA * 5.5 + sinA * 1.5;
        const isWorker = image.role === 'worker';
        const isFrontOrActive = idx === frontIndex || activeId === image.id;
        const hasError = Boolean(failedIds[image.id]);

        return (
          <button
            key={image.id}
            type="button"
            onClick={() => handleCardClick(image, idx)}
            onMouseEnter={() => setActiveId(image.id)}
            onMouseLeave={() => setActiveId((prev) => (prev === image.id ? null : prev))}
            onFocus={() => setActiveId(image.id)}
            onBlur={() => setActiveId((prev) => (prev === image.id ? null : prev))}
            aria-label={`${image.label} (${isWorker ? 'Worker' : 'Hotel'}). Clic para ${isPaused ? 'reanudar' : 'pausar'} carrusel`}
            style={{
              width: cardWidth,
              height: cardHeight,
              zIndex,
              opacity,
              filter: blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
              boxShadow:
                depth > 0.55
                  ? '0 30px 60px -16px rgba(11,11,14,0.46), 0 10px 24px -8px rgba(11,11,14,0.24)'
                  : '0 12px 26px -12px rgba(11,11,14,0.22)',
              transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`,
            }}
            className={`group absolute left-1/2 top-1/2 rounded-3xl overflow-hidden bg-[#0B0B0E] border border-white/75 ring-1 ring-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A13] cursor-pointer ${
              reducedMotion ? '' : 'transition-[box-shadow,opacity] duration-200'
            }`}
          >
            {hasError ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-3 bg-gradient-to-b from-[#1A1619] to-[#0B0B0E] text-[#F5F1EC]">
                {isWorker ? (
                  <User className="w-6 h-6 text-[#FF6A13]" strokeWidth={1.8} />
                ) : (
                  <Building2 className="w-6 h-6 text-[#93C5FD]" strokeWidth={1.8} />
                )}
                <span className="font-mono text-[10px] text-center leading-tight text-[#A89F98]">
                  {image.label}
                </span>
              </div>
            ) : (
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                onError={() => handleImageError(image.id)}
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(11,11,14,0.72) 0%, rgba(11,11,14,0.08) 40%, transparent 72%)',
              }}
            />

            {/* Texto breve alusivo a la escena y a HOT COMPANY solo en tarjeta frontal/activa */}
            <span
              className={`absolute bottom-2.5 left-2.5 right-2.5 rounded-full px-2.5 py-1 text-[10px] font-sans font-medium tracking-tight truncate text-center backdrop-blur-md border transition-opacity duration-200 ${
                isFrontOrActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
              } ${
                isWorker
                  ? 'bg-[#0B0B0E]/80 border-[#FF6A13]/45 text-[#F5F1EC]'
                  : 'bg-[#0B0B0E]/80 border-[#60A5FA]/45 text-[#F5F1EC]'
              }`}
            >
              {image.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

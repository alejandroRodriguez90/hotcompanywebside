import type Lenis from 'lenis';
import { NAV_OFFSET_PX } from './constants';

let activeLenis: Lenis | null = null;

/** Registra la instancia global de Lenis (o la limpia al desmontarse). */
export const setActiveLenis = (instance: Lenis | null): void => {
  activeLenis = instance;
};

/** Pausa temporalmente el scroll suave global de Lenis (por ejemplo al abrir un modal bloqueante). */
export const pauseActiveLenis = (): void => {
  activeLenis?.stop();
};

/** Reanuda el scroll suave global de Lenis tras cerrar un modal bloqueante. */
export const resumeActiveLenis = (): void => {
  activeLenis?.start();
};

interface ScrollOptions {
  immediate?: boolean;
  offset?: number;
  /** Duración del scroll con Lenis, en segundos (por defecto, la de Lenis). */
  duration?: number;
}

/** Decodifica un fragmento de URL (`#worker%26hotel` -> `worker&hotel`) sin lanzar errores. */
export function decodeFragment(fragment: string): string {
  const raw = fragment.startsWith('#') ? fragment.slice(1) : fragment;
  if (!raw) return '';
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Resuelve un ancla de forma segura (soporta IDs con `&` como `#worker&hotel`
 * sin lanzar `SyntaxError` en `document.querySelector`).
 */
export function resolveAnchor(target: string): HTMLElement | null {
  const id = decodeFragment(target);
  if (!id) return null;

  const byId = document.getElementById(id);
  if (byId) return byId;

  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return document.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
  }

  return null;
}

/**
 * Scroll hacia un ancla usando Lenis cuando está disponible (suave por
 * defecto). Sin Lenis —por prefers-reduced-motion— se usa `behavior: 'instant'`
 * para no pelear con el `scroll-behavior: smooth` global de index.html/index.css.
 * No se usa `lock` ni `force`: un gesto del usuario puede interrumpir el scroll
 * programado y retomar el control en cualquier momento. Un `offset` negativo
 * deja la cámara más arriba; uno positivo, más abajo.
 */
export function scrollToAnchoredElement(
  target: string | HTMLElement,
  { immediate = false, offset = 0, duration }: ScrollOptions = {},
): boolean {
  const element = typeof target === 'string' ? resolveAnchor(target) : target;
  if (!element) return false;

  if (activeLenis) {
    // Recalcula dimensiones por si se acaba de montar otra ruta (ej. /registro -> /).
    activeLenis.resize();
    const shouldForce = immediate || activeLenis.isStopped;
    activeLenis.scrollTo(element, {
      offset,
      immediate: shouldForce,
      duration,
      force: shouldForce,
    });
    return true;
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  return true;
}

/** Vuelve al inicio con la misma estrategia que `scrollToAnchoredElement`. */
export function scrollToTop({ immediate = false }: ScrollOptions = {}): void {
  if (activeLenis) {
    activeLenis.resize();
    const shouldForce = immediate || activeLenis.isStopped;
    activeLenis.scrollTo(0, {
      immediate: shouldForce,
      force: shouldForce,
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/**
 * Navega a una sección ancla (`#workers`, `#hoteles`, etc.) desde `/` o desde otra ruta.
 */
export function scrollToSectionAnchor(
  href: string,
  {
    pathname,
    navigate,
    offset = -NAV_OFFSET_PX,
    delayMs = 0,
  }: {
    pathname: string;
    navigate: (to: string, opts?: { state?: unknown }) => void;
    offset?: number;
    delayMs?: number;
  },
): void {
  const normalizedHref = href.startsWith('#') ? `#${decodeFragment(href)}` : href;

  if (pathname !== '/') {
    const goHome = () => navigate('/', { state: { scrollTo: normalizedHref } });
    if (delayMs > 0) {
      window.setTimeout(goHome, delayMs);
    } else {
      goHome();
    }
    return;
  }

  const runScroll = () => {
    // #inicio siempre debe quedar exactamente en y = 0 (sin offset negativo).
    if (normalizedHref === '#inicio') {
      scrollToTop();
    } else {
      scrollToAnchoredElement(normalizedHref, { offset });
    }
    window.history.replaceState(null, '', normalizedHref);
  };

  if (delayMs > 0) {
    window.setTimeout(runScroll, delayMs);
  } else {
    runScroll();
  }
}

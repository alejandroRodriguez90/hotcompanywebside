import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Loader } from '../components/layout/Loader';

const TRANSITION_DURATION_MS = 480;
const TRANSITION_HOLD_MS = 80;

export interface NavigateWithLoaderOptions {
  /** Evento opcional para respetar clics con modificadores (Ctrl/Cmd/Shift/Alt/botón central). */
  event?: React.MouseEvent | React.KeyboardEvent;
  /** Atributo target opcional; si es "_blank" no intercepta la navegación. */
  target?: string;
}

interface NavigationPreloaderContextValue {
  /** Inicia el preloader de transición y navega a la ruta indicada al completar la carga. */
  navigateWithLoader: (to: string, options?: NavigateWithLoaderOptions) => void;
  /** Atajo para navegar a `/registro` con el preloader de transición. */
  goToRegister: (options?: NavigateWithLoaderOptions) => void;
  /** Indica si hay una transición con preloader en curso. */
  isTransitioning: boolean;
}

interface ActiveTransition {
  id: number;
  to: string;
}

const NavigationPreloaderContext = createContext<NavigationPreloaderContextValue | null>(null);

function shouldBypassInterception(options?: NavigateWithLoaderOptions): boolean {
  if (!options) return false;
  if (options.target === '_blank') return true;

  const { event } = options;
  if (!event) return false;

  if ('button' in event && typeof event.button === 'number' && event.button !== 0) {
    return true;
  }

  return Boolean(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

/**
 * Proveedor que coordina el preloader de transición bajo demanda antes de navegar.
 * Debe montarse dentro de `<BrowserRouter>`.
 */
export const NavigationPreloaderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [activeTransition, setActiveTransition] = useState<ActiveTransition | null>(null);
  const isTransitioningRef = useRef(false);
  const nextIdRef = useRef(1);

  const cancelTransition = useCallback(() => {
    isTransitioningRef.current = false;
    setActiveTransition(null);
  }, []);

  // Si el usuario navega con el historial (atrás/adelante) durante la transición,
  // cancelamos el preloader para que nunca quede bloqueando la vista.
  useEffect(() => {
    if (!activeTransition) return;

    const handlePopState = () => {
      cancelTransition();
    };

    // Respaldo de seguridad: evita que el preloader quede bloqueando la vista si onExitComplete no dispara.
    const safetyTimer = window.setTimeout(() => {
      cancelTransition();
    }, 2500);

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [activeTransition, cancelTransition]);

  useEffect(() => {
    return () => {
      isTransitioningRef.current = false;
    };
  }, []);

  const navigateWithLoader = useCallback(
    (to: string, options?: NavigateWithLoaderOptions) => {
      if (shouldBypassInterception(options)) return;

      options?.event?.preventDefault();

      if (isTransitioningRef.current) return;
      const targetPathname = to.split('?')[0];
      if (pathname === targetPathname && !to.includes('?')) return;

      isTransitioningRef.current = true;

      if (targetPathname === '/registro') {
        // Precargamos el chunk lazy de Register en paralelo mientras corre el preloader.
        void import('../pages/Register');
      }

      const id = nextIdRef.current++;
      setActiveTransition({ id, to });
    },
    [pathname],
  );

  const goToRegister = useCallback(
    (options?: NavigateWithLoaderOptions) => {
      navigateWithLoader('/registro', options);
    },
    [navigateWithLoader],
  );

  const handleReadyToNavigate = useCallback(() => {
    if (!isTransitioningRef.current || !activeTransition) return;
    navigate(activeTransition.to);
  }, [activeTransition, navigate]);

  const handleComplete = useCallback(() => {
    cancelTransition();
  }, [cancelTransition]);

  return (
    <NavigationPreloaderContext.Provider
      value={{
        navigateWithLoader,
        goToRegister,
        isTransitioning: activeTransition !== null,
      }}
    >
      {children}

      {activeTransition && (
        <Loader
          key={`nav-loader-${activeTransition.id}`}
          durationMs={TRANSITION_DURATION_MS}
          holdMs={TRANSITION_HOLD_MS}
          ariaLabel="Cargando registro"
          onReadyToNavigate={handleReadyToNavigate}
          onComplete={handleComplete}
        />
      )}
    </NavigationPreloaderContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useNavigateWithLoader(): NavigationPreloaderContextValue {
  const ctx = useContext(NavigationPreloaderContext);
  if (!ctx) {
    throw new Error('useNavigateWithLoader debe usarse dentro de NavigationPreloaderProvider');
  }
  return ctx;
}

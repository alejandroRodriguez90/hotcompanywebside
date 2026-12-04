import { useCallback, useEffect, useLayoutEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Background } from './components/layout/Background';
import { CustomCursor } from './components/layout/CustomCursor';
import { Loader } from './components/layout/Loader';
import { IncentiveModal } from './components/ui/IncentiveModal';
import { StickyConversionBar } from './components/ui/StickyConversionBar';
import { WelcomeVideoModal } from './components/modals/WelcomeVideoModal';
import { NavigationPreloaderProvider } from './context/NavigationPreloaderContext';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { useReducedMotion } from './hooks/useReducedMotion';
import { scrollToTop, setActiveLenis } from './lib/scroll';

const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Register = lazy(() => import('./pages/Register'));

// Garantiza que el modal de incentivo se muestre una sola vez por carga de página (se resetea en F5).
let hasShownIncentive = false;
// Garantiza que la modal obligatoria de bienvenida se muestre una sola vez por carga de página (se resetea en F5).
let hasDismissedWelcome = false;

function AppShell({
  loaderComplete,
  loaderRevealing,
}: {
  loaderComplete: boolean;
  loaderRevealing: boolean;
}) {
  const { pathname } = useLocation();
  const isRegisterRoute = pathname === '/registro';
  const [showIncentiveModal, setShowIncentiveModal] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  // Desbloquea la entrada/latido del CTA "Regístrate hoy" solo después del video de bienvenida.
  const [introUnlocked, setIntroUnlocked] = useState(isRegisterRoute);

  useEffect(() => {
    if ((!loaderRevealing && !loaderComplete) || isRegisterRoute || hasDismissedWelcome) return;
    setShowWelcomeModal(true);
  }, [loaderRevealing, loaderComplete, isRegisterRoute, showWelcomeModal]);

  useEffect(() => {
    if (isRegisterRoute) setIntroUnlocked(true);
  }, [isRegisterRoute]);

  useEffect(() => {
    if (!loaderComplete || isRegisterRoute || showWelcomeModal || hasShownIncentive) return;

    let ticking = false;

    const checkScrollProgress = () => {
      ticking = false;
      if (hasShownIncentive) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      if (window.scrollY / maxScroll >= 0.3) {
        hasShownIncentive = true;
        setShowIncentiveModal(true);
        window.removeEventListener('scroll', onScroll);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(checkScrollProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [loaderComplete, isRegisterRoute, showWelcomeModal]);

  return (
    <div className="flex flex-col min-h-screen text-[#F5F1EC]">
      {/* Barra de Navegación Inteligente */}
      <Navbar
        showRegisterCta={!isRegisterRoute}
        loaderComplete={loaderComplete}
        introUnlocked={introUnlocked}
      />

      {/* Rutas de la Aplicación */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/registro"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-[#FF6A13] border-t-transparent animate-spin"
                      aria-label="Cargando formulario de registro"
                    />
                  </div>
                }
              >
                <Register />
              </Suspense>
            }
          />
          <Route
            path="/privacidad"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-[#FF6A13] border-t-transparent animate-spin"
                      aria-label="Cargando política de privacidad"
                    />
                  </div>
                }
              >
                <Privacy />
              </Suspense>
            }
          />
          <Route
            path="/terminos"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-[#FF6A13] border-t-transparent animate-spin"
                      aria-label="Cargando términos y condiciones"
                    />
                  </div>
                }
              >
                <Terms />
              </Suspense>
            }
          />
          <Route
            path="/terminos-y-condiciones"
            element={<Navigate to="/terminos" replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* Pie de Página Corporativo */}
      {!isRegisterRoute && <Footer />}

      {/* Modal obligatoria de bienvenida con video y PWA (z-[500], debajo de Loader z-[99999]) */}
      <WelcomeVideoModal
        isOpen={showWelcomeModal && !isRegisterRoute}
        onClose={() => {
          hasDismissedWelcome = true;
          setShowWelcomeModal(false);
          setIntroUnlocked(true);
        }}
      />

      {/* Modal de incentivo Credihots (30% de scroll, excluido en /registro y mientras bienvenida está abierta) */}
      <IncentiveModal
        isOpen={showIncentiveModal && !isRegisterRoute && !showWelcomeModal}
        onClose={() => {
          hasShownIncentive = true;
          setShowIncentiveModal(false);
        }}
      />

      {/* Sticky bar de notificaciones tipo chat (excluida en /registro, pausada con modales) */}
      {!isRegisterRoute && (
        <StickyConversionBar
          enabled={loaderComplete && !isRegisterRoute}
          suppressed={showIncentiveModal || showWelcomeModal}
        />
      )}
    </div>
  );
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [loaderComplete, setLoaderComplete] = useState(false);
  const [loaderRevealing, setLoaderRevealing] = useState(false);

  // Inicializar Lenis para scroll suave global sincronizado (solo desktop no táctil)
  useEffect(() => {
    const isTouchOrSmall =
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches);

    if (reducedMotion || isTouchOrSmall) {
      setActiveLenis(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });
    setActiveLenis(lenis);

    let animationFrameId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      setActiveLenis(null);
    };
  }, [reducedMotion]);

  // En F5 el navegador restaura la posición anterior. Se desactiva en index.html
  // y aquí se fuerza #inicio antes del primer paint, al cargar y al revelar el preloader.
  const resetInitialScroll = useCallback(() => {
    scrollToTop({ immediate: true });
  }, []);

  useLayoutEffect(() => {
    resetInitialScroll();

    window.addEventListener('load', resetInitialScroll);
    window.addEventListener('pageshow', resetInitialScroll);

    return () => {
      window.removeEventListener('load', resetInitialScroll);
      window.removeEventListener('pageshow', resetInitialScroll);
    };
  }, [resetInitialScroll]);

  const handleLoaderReady = useCallback(() => {
    resetInitialScroll();
    setLoaderRevealing(true);
  }, [resetInitialScroll]);

  return (
    <BrowserRouter>
      <NavigationPreloaderProvider>
        {/* Pantalla de Carga Inicial con el Dado */}
        <Loader
          durationMs={260}
          holdMs={20}
          onReadyToNavigate={handleLoaderReady}
          onComplete={() => setLoaderComplete(true)}
        />

        {/* Cursor Personalizado en Escritorio */}
        <CustomCursor />

        {/* Malla de Fondo Dinámica */}
        <Background />

        <AppShell loaderComplete={loaderComplete} loaderRevealing={loaderRevealing} />
      </NavigationPreloaderProvider>
    </BrowserRouter>
  );
}

export default App;

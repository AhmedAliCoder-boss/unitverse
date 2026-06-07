import { Provider } from 'react-redux';
import store from './redux/store';
import Header from './components/Header';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import PWAInstallButton from './components/PWAInstallButton';
import PageMeta from './components/PageMeta';
import {
  DefaultLoadingSkeleton,
  HomeLoadingSkeleton,
  ConverterLoadingSkeleton,
  HistoryLoadingSkeleton,
  FavoritesLoadingSkeleton,
  CalculatorLoadingSkeleton,
  ToolsLoadingSkeleton,
  ReferenceLoadingSkeleton,
  InfoLoadingSkeleton,
  NotFoundLoadingSkeleton,
} from './components/skeletons';
import OfflineIndicator from './components/OfflineIndicator';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { routeConfig } from './routes';

function AppContent() {
  const location = useLocation();

  // Always apply dark theme and scroll to top on route change
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  const getSkeletonFallback = (path) => {
    const calculatorRoutes = [
      '/calculator', '/percentage', '/bmi', '/fraction', '/average', '/grade', '/gpa',
      '/mortgage', '/compound', '/age', '/date', '/timecalc', '/speed', '/fuel',
      '/loan', '/investment', '/savings', '/discount', '/tip', '/area', '/volume',
      '/perimeter', '/ratio', '/percentagechange', '/markup', '/margin', '/breakeven'
    ];

    const toolRoutes = [
      '/notepad', '/stopwatch', '/timer', '/countdown', '/worldclock', '/temperature',
      '/password', '/qrcode', '/colorpicker'
    ];

    if (path === '/') return <HomeLoadingSkeleton />;
    if (path === '/converter') return <ConverterLoadingSkeleton />;
    if (['/history', '/favorites'].includes(path)) return <HistoryLoadingSkeleton />;
    if (calculatorRoutes.includes(path)) return <CalculatorLoadingSkeleton />;
    if (toolRoutes.includes(path)) return <ToolsLoadingSkeleton />;
    if (path === '/reference') return <ReferenceLoadingSkeleton />;
    if (path === '*') return <NotFoundLoadingSkeleton />;
    return <InfoLoadingSkeleton />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <PageMeta />
      <Header />
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <Suspense fallback={<DefaultLoadingSkeleton />}>
            <Routes>
              {routeConfig.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={
                    <Suspense fallback={getSkeletonFallback(route.path)}>
                      <route.component />
                    </Suspense>
                  }
                />
              ))}
            </Routes>
          </Suspense>
        </div>
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={3000} />
      <PWAInstallButton />
      <OfflineIndicator />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AppContent />
      </Provider>
    </ErrorBoundary>
  );
}

export default App

import { Provider } from 'react-redux';
import store from './redux/store';
import Header from './components/Header';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import PWAInstallButton from './components/PWAInstallButton';
import PageMeta from './components/PageMeta';
import LoadingSkeleton from './components/LoadingSkeleton';
import OfflineIndicator from './components/OfflineIndicator';
import { Routes, Route } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { routeConfig } from './routes';

function AppContent() {
  // Always apply dark theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <PageMeta />
      <Header />
      <main className="flex-1 px-4 sm:px-6">
        <Suspense fallback={<LoadingSkeleton />}>
          <Routes>
            {routeConfig.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<route.component />}
              />
            ))}
          </Routes>
        </Suspense>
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

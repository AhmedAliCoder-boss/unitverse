import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook for analytics integration
 * Tracks page views and events
 */
export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: location.pathname,
        page_title: document.title
      });
    }

    // Track with Microsoft Clarity if available
    if (typeof window !== 'undefined' && window.clarity) {
      window.clarity('set', 'page', location.pathname);
    }
  }, [location.pathname]);

  const trackEvent = useCallback((eventName, parameters = {}) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, parameters);
    }
  }, []);

  const trackConversion = useCallback((calculatorType, result) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        calculator_type: calculatorType,
        result_value: typeof result === 'number' ? result : null
      });
    }
  }, []);

  const trackError = useCallback((error, context = {}) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'exception', {
        description: error.message || String(error),
        fatal: false,
        ...context
      });
    }
  }, []);

  return {
    trackEvent,
    trackConversion,
    trackError
  };
};

/**
 * Hook to initialize Google Analytics
 */
export const useGoogleAnalytics = (measurementId) => {
  useEffect(() => {
    if (!measurementId) return;

    // Load Google Analytics script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);

    return () => {
      // Cleanup script if needed
      const existingScript = document.querySelector(`script[src*="${measurementId}"]`);
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, [measurementId]);
};

/**
 * Hook to initialize Microsoft Clarity
 */
export const useMicrosoftClarity = (clarityId) => {
  useEffect(() => {
    if (!clarityId) return;

    // Load Microsoft Clarity script
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", clarityId);

    return () => {
      // Cleanup if needed
      if (window.clarity) {
        delete window.clarity;
      }
    };
  }, [clarityId]);
};

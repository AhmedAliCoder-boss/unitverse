import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta } from '../routes';

const PageMeta = () => {
  const location = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(location.pathname);

    // Update document title
    document.title = meta.title;

    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = meta.description;

    // Update or create meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = meta.keywords;

    // Update Open Graph tags
    updateOrCreateMeta('property', 'og:title', meta.title);
    updateOrCreateMeta('property', 'og:description', meta.description);
    updateOrCreateMeta('property', 'og:type', 'website');
    updateOrCreateMeta('property', 'og:url', window.location.href);
    updateOrCreateMeta('property', 'og:image', '/images/unitverse logo2.png');

    // Update Twitter Card tags
    updateOrCreateMeta('name', 'twitter:title', meta.title);
    updateOrCreateMeta('name', 'twitter:description', meta.description);
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('name', 'twitter:image', '/images/unitverse logo2.png');

  }, [location.pathname]);

  const updateOrCreateMeta = (attribute, value, content) => {
    let meta = document.querySelector(`meta[${attribute}="${value}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attribute, value);
      document.head.appendChild(meta);
    }
    meta.content = content;
  };

  return null;
};

export default PageMeta;

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Automatically keeps the canonical tag in <head> synced with the current URL path.
 * This guarantees Google and SEO crawlers always see the correct canonical URL for every page.
 */
export const CanonicalManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const baseUrl = 'https://bsnutri.com';
    const path = location.pathname;
    const canonicalHref = `${baseUrl}${path === '/' ? '/' : path}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonicalLink) {
      canonicalLink.href = canonicalHref;
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      canonicalLink.href = canonicalHref;
      canonicalLink.id = 'canonical-url';
      document.head.appendChild(canonicalLink);
    }

    // Trigger Google Analytics pageview on route change if gtag exists
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_path: path,
        page_location: window.location.href,
        page_title: document.title
      });
    }
  }, [location.pathname]);

  return null;
};

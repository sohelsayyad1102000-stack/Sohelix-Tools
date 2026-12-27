import { useRoutes, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { routes } from '../routes';
import { useAnalytics } from '../hooks/useAnalytics';
import { Fragment, useEffect } from 'react';
import { CookiePreferences } from './CookiePreferences';
import { normalizeInternalLink } from '../lib/utils';

export default function App() {
  useAnalytics();
  const content = useRoutes(routes);
  const location = useLocation();
  const navigate = useNavigate();

  // SEO: Enforce trailing slashes and normalize URLs client-side
  useEffect(() => {
    const currentPath = location.pathname;
    const normalizedPath = normalizeInternalLink(currentPath);
    
    if (currentPath !== normalizedPath) {
      console.warn(`[SEO] Non-normalized URL detected: ${currentPath}. Normalizing to ${normalizedPath}`);
      navigate(normalizedPath + location.search + location.hash, { replace: true });
    }
  }, [location, navigate]);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-blue-700 focus:p-3">Skip to main content</a>
      <Navbar />
      <main id="main-content" className="flex-1 min-w-0 min-h-[calc(100vh-4rem)]">
        <Fragment key={normalizeInternalLink(location.pathname)}>{content}</Fragment>
      </main>
      <Footer />
      <CookiePreferences />
    </div>
  );
}

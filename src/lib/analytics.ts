/** Optional first-party analytics preference. Never send file names, contents, or URL query values. */
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: unknown[];
  }
}
export const MEASUREMENT_ID = 'G-3DBCSQ97QK';
const KEY = 'sohelix-analytics-consent-v1';
export type Consent = 'allow' | 'deny' | null;
const isProduction = () => typeof window !== 'undefined' && window.location.hostname === 'sohelix.com';
export function getConsent(): Consent {
  if (typeof window === 'undefined') return null;
  try {
    const value = localStorage.getItem(KEY);
    return value === 'allow' || value === 'deny' ? value : null;
  } catch { return null; }
}
let sessionConsent: Consent = null;
let initialized = false;
let lastPath = '';
let previousPage = '';
const cleanPath = (path: string) => {
  let clean = (path.split(/[?#]/)[0] || '/').replace(/\/{2,}/g, '/');
  if (!clean.endsWith('/') && !clean.split('/').pop()?.includes('.')) clean += '/';
  return clean;
};
function safeInitialReferrer() {
  try {
    const ref = new URL(document.referrer);
    return ref.protocol === 'https:' || ref.protocol === 'http:' ? ref.origin + '/' : '';
  } catch { return ''; }
}
function enabled() { return isProduction() && (sessionConsent ?? getConsent()) === 'allow'; }
function loadAnalytics() {
  if (!enabled() || initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false, page_location: location.origin + cleanPath(location.pathname), page_referrer: safeInitialReferrer(), cookie_domain: 'none', cookie_prefix: 'sohelix_main', allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(script);
}
export function setConsent(value: Exclude<Consent, null>) {
  sessionConsent = value;
  try { localStorage.setItem(KEY, value); } catch {}
  // Google's disable flag also stops an already loaded tag after revocation.
  if (!isProduction()) return;
  (window as any)['ga-disable-' + MEASUREMENT_ID] = value !== 'allow';
  if (initialized) window.gtag?.('consent', 'update', { analytics_storage: value === 'allow' ? 'granted' : 'denied' });
  if (value === 'deny') {
    lastPath = '';
    previousPage = '';
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (/^sohelix_main_?_ga(?:_|$)/.test(name)) {
        document.cookie = name + '=; Max-Age=0; path=/';
      }
    }
  } else trackPageView(location.pathname);
}
export const trackEvent = (action: string, params: Record<string, any> = {}) => {
  if (!enabled()) return;
  loadAnalytics();
  const allowed = ['tool_name', 'file_count', 'batch_size', 'batch_download', 'button_name', 'duration_seconds', 'page_path', 'page_location'];
  const safe = Object.fromEntries(Object.entries(params).filter(([key]) => allowed.includes(key)));
  window.gtag?.('event', action, { ...safe, page_location: location.origin + cleanPath(location.pathname), page_referrer: previousPage || safeInitialReferrer() });
};
export const trackPageView = (path: string) => {
  if (!enabled()) return;
  const clean = cleanPath(path);
  if (lastPath === clean) return;
  lastPath = clean;
  trackEvent('page_view', { page_path: clean, page_location: location.origin + clean });
  previousPage = location.origin + clean;
};

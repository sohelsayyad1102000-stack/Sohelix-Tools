/** Optional first-party analytics preference. Never send file names, contents, or URL query values. */
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: unknown[];
  }
}
export const MEASUREMENT_ID = 'G-JD5BBCTBZG';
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
function enabled() { return isProduction() && (sessionConsent ?? getConsent()) === 'allow'; }
function loadAnalytics() {
  if (!enabled() || initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false, page_location: location.origin + location.pathname, page_referrer: "", allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(script);
}
export function setConsent(value: Exclude<Consent, null>) {
  sessionConsent = value;
  try { localStorage.setItem(KEY, value); } catch {}
  // Google's disable flag also stops an already loaded tag after revocation.
  (window as any)['ga-disable-' + MEASUREMENT_ID] = value !== 'allow';
  if (value === 'deny') {
    lastPath = '';
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (/^_ga(?:_|$)/.test(name)) {
        document.cookie = name + '=; Max-Age=0; path=/';
        document.cookie = name + '=; Max-Age=0; path=/; domain=.sohelix.com';
      }
    }
  } else trackPageView(location.pathname);
}
export const trackEvent = (action: string, params: Record<string, any> = {}) => {
  if (!enabled()) return;
  loadAnalytics();
  const allowed = ['tool_name', 'file_count', 'batch_size', 'batch_download', 'button_name', 'duration_seconds', 'page_path', 'page_location'];
  const safe = Object.fromEntries(Object.entries(params).filter(([key]) => allowed.includes(key)));
  window.gtag?.('event', action, { ...safe, page_location: location.origin + location.pathname, page_referrer: '' });
};
export const trackPageView = (path: string) => {
  if (!enabled()) return;
  const clean = path.split(/[?#]/)[0];
  if (lastPath === clean) return;
  lastPath = clean;
  trackEvent('page_view', { page_path: clean, page_location: location.origin + clean });
};

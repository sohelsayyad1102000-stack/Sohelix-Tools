import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, setConsent, type Consent } from '../lib/analytics';

export function CookiePreferences() {
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<Consent>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setChoice(getConsent());
    setReady(true);
    const show = () => setOpen(true);
    window.addEventListener('sohelix-cookie-settings', show);
    return () => window.removeEventListener('sohelix-cookie-settings', show);
  }, []);
  if (!ready || (choice !== null && !open)) return null;
  const choose = (value: 'allow' | 'deny') => {
    setConsent(value);
    setChoice(value);
    setOpen(false);
  };
  return <aside aria-label="Analytics preferences" className="fixed bottom-3 inset-x-3 z-[60] mx-auto max-w-xl rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 shadow-xl">
    <h2 className="text-base font-bold">Your privacy choices</h2>
    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Optional analytics help us improve Sohelix. Tools work without analytics. <Link to="/privacy-policy/" className="underline">Privacy policy</Link>.</p>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <button type="button" className="rounded-lg border border-gray-400 px-3 py-2.5 text-sm font-semibold" onClick={() => choose('deny')}>Decline analytics</button>
      <button type="button" className="rounded-lg border border-gray-400 px-3 py-2.5 text-sm font-semibold" onClick={() => choose('allow')}>Allow analytics</button>
    </div>
  </aside>;
}

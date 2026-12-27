// Rates are normalized to units per USD. Never substitute fabricated rates.
const KEY = 'sohelix-exchange-rates-v1';
const DAY = 86400000;
const MAX_AGE = 7 * DAY;
const positive = value => typeof value === 'number' && Number.isFinite(value) && value > 0;

export function normalizeLatest(data, source, now = Date.now()) {
  if (!data || typeof data !== 'object' || !data.rates || typeof data.rates !== 'object') throw new Error('Invalid exchange rates');
  if (source === 'ExchangeRate-API' && (data.result !== 'success' || data.base_code !== 'USD')) throw new Error('Invalid exchange rates base');
  if (source === 'Frankfurter' && data.base !== 'USD') throw new Error('Invalid exchange rates base');
  const asOf = source === 'ExchangeRate-API' ? Number(data.time_last_update_unix) * 1000 : Date.parse(data.date + 'T00:00:00Z');
  if (!Number.isFinite(asOf) || asOf > now + DAY || now - asOf > MAX_AGE) throw new Error('Invalid or expired rates date');
  const rates = Object.fromEntries(Object.entries(data.rates).filter(([code, rate]) => /^[A-Z]{3}$/.test(code) && positive(rate)));
  rates.USD = 1;
  if (Object.keys(rates).length < 2) throw new Error('No usable rates');
  return { rates, asOf, fetchedAt: now, source };
}

export function crossRate(snapshot, from, to) {
  if (from === to) return 1;
  const a = snapshot?.rates?.[from], b = snapshot?.rates?.[to];
  return positive(a) && positive(b) ? b / a : null;
}

export function readCachedRates(storage, now = Date.now()) {
  try {
    const value = JSON.parse(storage?.getItem(KEY) || 'null');
    if (!value || !['ExchangeRate-API', 'Frankfurter'].includes(value.source) || !Number.isFinite(value.asOf) || !Number.isFinite(value.fetchedAt) || value.asOf > now + DAY || value.fetchedAt > now || now - value.asOf > MAX_AGE || value.rates?.USD !== 1) return null;
    return value;
  } catch { return null; }
}

async function fetchJSON(url, signal, fetcher) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(abort, 6500);
  try {
    const response = await fetcher(url, { signal: controller.signal, credentials: 'omit' });
    if (!response.ok) throw new Error('Rate provider unavailable');
    return await response.json();
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

/** @param {{storage?: Storage, signal?: AbortSignal, force?: boolean, fetcher?: typeof fetch, now?: number}} [options] */
export async function loadRates({ storage, signal, force = false, fetcher = fetch, now = Date.now() } = {}) {
  const cached = readCachedRates(storage, now);
  if (!force && cached && now - cached.fetchedAt < DAY && now - cached.asOf < 3 * DAY) return { snapshot: cached, offline: false };
  for (const [source, url] of [
    ['ExchangeRate-API', 'https://open.er-api.com/v6/latest/USD'],
    ['Frankfurter', 'https://api.frankfurter.dev/v1/latest?base=USD'],
  ]) {
    if (signal?.aborted) throw new Error('Cancelled');
    try {
      const snapshot = normalizeLatest(await fetchJSON(url, signal, fetcher), source, now);
      if (cached && cached.asOf > snapshot.asOf) return { snapshot: cached, offline: true };
      try { storage?.setItem(KEY, JSON.stringify(snapshot)); } catch {}
      return { snapshot, offline: false };
    } catch { /* Try the next documented provider. */ }
  }
  if (signal?.aborted) throw new Error('Cancelled');
  if (cached) return { snapshot: cached, offline: true };
  throw new Error('Exchange rates unavailable. Please retry.');
}

export function normalizeHistory(data, to) {
  if (!data?.rates || typeof data.rates !== 'object') throw new Error('Historical rates unavailable');
  const result = Object.entries(data.rates)
    .filter(([date, rates]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && positive(rates?.[to]))
    .map(([date, rates]) => ({ date, rate: rates[to] }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!result.length) throw new Error('Historical rates unavailable');
  return result;
}

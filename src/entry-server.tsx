import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './components/App';
import { preloadRoutePages } from './routes';

// Resolve page modules first. Heavy interactive tool UIs retain their existing
// mount-time boundary; the headings, explanations and links render synchronously.
export async function render(url: string): Promise<{ html: string; helmet: any }> {
  await preloadRoutePages();
  const helmetContext: any = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <MemoryRouter initialEntries={[url]}><App /></MemoryRouter>
    </HelmetProvider>
  );
  if (/<!--\$\?-->|<!--\$!-->|<div hidden id="S:/.test(html)) {
    throw new Error(`Unresolved Suspense content during static render: ${url}`);
  }
  return { html: html.trim(), helmet: helmetContext.helmet };
}

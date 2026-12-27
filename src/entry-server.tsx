import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { PassThrough } from 'node:stream';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './components/App';

export function render(url: string): Promise<{ html: string; helmet: any }> {
  const helmetContext: any = {};
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    let html = '';
    output.setEncoding('utf8');
    output.on('data', (chunk) => { html += chunk; });
    const timer = setTimeout(() => {
      stream.abort();
      reject(new Error(`Timed out rendering ${url}`));
    }, 30000);
    output.on('error', (error) => { clearTimeout(timer); reject(error); });
    output.on('end', () => { clearTimeout(timer); resolve({ html: html.trim(), helmet: helmetContext.helmet }); });
    const stream = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <MemoryRouter initialEntries={[url]}><App /></MemoryRouter>
      </HelmetProvider>,
      {
        onAllReady() { stream.pipe(output); },
        onShellError(error) { clearTimeout(timer); reject(error); },
        onError(error) { clearTimeout(timer); reject(error); },
      }
    );
  });
}

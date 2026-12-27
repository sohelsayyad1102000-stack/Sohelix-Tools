import React from 'react';
import { SEO } from './SEO';
import manifest from '../../scripts/social-images.json';

export const OGPreview: React.FC = () => (
  <section className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10">
    <SEO title="Social Preview Gallery" description="Preview and download Sohelix social images." noindex />
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Social preview images</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {manifest.map(item => (
          <article key={item.slug} className="rounded-xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <img src={`/og/${item.slug}.png`} alt={item.title} width={1200} height={630} loading="lazy" decoding="async" className="w-full h-auto" />
            <div className="p-4 flex flex-wrap gap-2 items-center justify-between">
              <span className="font-semibold text-gray-900 dark:text-white">{item.title}</span>
              <a href={`/og/${item.slug}.png`} download className="text-blue-600 dark:text-blue-400 text-sm font-semibold">Download PNG</a>
              {item.blog && <a href={`/blog-images/${item.slug}.webp`} download className="text-blue-600 dark:text-blue-400 text-sm font-semibold">Download WebP</a>}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

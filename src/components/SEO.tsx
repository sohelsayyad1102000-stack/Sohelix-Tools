import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { normalizeCanonicalUrl } from '../lib/seo';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  slug?: string;
  schema?: any | any[];
  noindex?: boolean;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  canonical,
  slug,
  schema,
  noindex = false,
}) => {
  const siteName = 'Sohelix';
  const location = useLocation();
  
  // Use canonical if provided, otherwise normalize the current URL
  const canonicalUrl = normalizeCanonicalUrl(canonical || location.pathname);

  // Use static PNG OG images for maximum compatibility
  const staticPage = location.pathname.replace(/^\/|\/$/g, '') || 'home';
  const staticSlugs = ['home', 'blog', 'about', 'contact', 'faq', 'privacy-policy', 'terms', 'disclaimer'];
  const ogImageSlug = slug || (staticSlugs.includes(staticPage) ? staticPage : 'default');
  const isArticle = /^\/blog\/[^/]+/.test(new URL(canonicalUrl).pathname);
  const ogImageUrl = `https://sohelix.com/og/${ogImageSlug}.png`;
  
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const displayDescription = description || 'Free online tools for images, PDFs, text, SEO and everyday calculations. No signup required.';

  const defaultSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Sohelix",
      "url": "https://sohelix.com/",
      "logo": "https://sohelix.com/favicon.svg"
    }
  ];

  const combinedSchema = Array.isArray(schema) 
    ? [...defaultSchemas, ...schema] 
    : schema 
      ? [...defaultSchemas, schema] 
      : defaultSchemas;

  const tags: Array<{ name?: string; property?: string; content: string }> = [
    { name: 'description', content: displayDescription },
    ...(keywords ? [{ name: 'keywords', content: keywords.join(', ') }] : []),
    { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow' },
    { property: 'og:site_name', content: siteName },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: displayDescription },
    { property: 'og:type', content: isArticle ? 'article' : 'website' },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:image', content: ogImageUrl },
    { property: 'og:image:alt', content: fullTitle },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: fullTitle },
    { name: 'twitter:description', content: displayDescription },
    { name: 'twitter:image', content: ogImageUrl },
    { name: 'twitter:image:alt', content: fullTitle },
    { name: 'twitter:image:width', content: '1200' },
    { name: 'twitter:image:height', content: '630' },
  ];

  // React 19 hoists metadata in client renders. The prerendered tags are not
  // owned by the client root, so rendering them twice creates stale duplicate
  // metadata during SPA navigation. Manage this one marked group explicitly.
  const headState = JSON.stringify({ title: fullTitle, canonicalUrl, tags, schemas: combinedSchema });
  useEffect(() => {
    const state = JSON.parse(headState) as {
      title: string;
      canonicalUrl: string;
      tags: typeof tags;
      schemas: any[];
    };
    const fragment = document.createDocumentFragment();
    const add = (element: HTMLElement) => {
      element.setAttribute('data-sohelix-seo', '');
      fragment.appendChild(element);
    };
    const pageTitle = document.createElement('title');
    pageTitle.textContent = state.title;
    add(pageTitle);
    for (const tag of state.tags) {
      const meta = document.createElement('meta');
      if (tag.name) meta.name = tag.name;
      if (tag.property) meta.setAttribute('property', tag.property);
      meta.content = tag.content;
      add(meta);
    }
    const canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    canonicalLink.href = state.canonicalUrl;
    add(canonicalLink);
    for (const item of state.schemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(item);
      add(script);
    }
    document.head.querySelectorAll('[data-sohelix-seo]').forEach(node => node.remove());
    document.head.appendChild(fragment);
  }, [headState]);

  // Server prerender must retain all tags in the HTML for non-JS crawlers.
  if (typeof document !== 'undefined') return null;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {tags.map(tag => <meta key={tag.name || tag.property} {...tag} />)}
      <link rel="canonical" href={canonicalUrl} />
      {combinedSchema.map((item, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(item)}</script>
      ))}
    </Helmet>
  );
};

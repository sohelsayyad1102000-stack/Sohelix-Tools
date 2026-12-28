import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { BLOG_POSTS } from '../constants/blog';
import { TOOL_GUIDES } from '../constants/toolGuides';
import { TOOL_DIRECTORY as TOOLS } from '../constants/directory';
import { SEO } from '../components/SEO';
import { NotFound } from './NotFound';
import { generateMeta } from '../lib/seo';
import { Calendar, User, ArrowLeft, Share2, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [shareStatus, setShareStatus] = useState('');
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  const related = BLOG_POSTS.filter(item => item.slug !== post.slug && item.category === post.category).slice(0, 3);
  const guideTool = TOOLS.find(tool => TOOL_GUIDES[tool.id]?.article === post.slug);
  const { title: seoTitle, metaDescription } = generateMeta({
    type: 'blog',
    name: post.title,
    description: post.description
  });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": new URL(post.image || "/og/default.png", "https://sohelix.com").href,
    "author": {
      "@type": "Organization",
      "name": post.author,
      "url": "https://sohelix.com/about/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Sohelix",
      "logo": {
        "@type": "ImageObject",
        "url": "https://sohelix.com/favicon.svg"
      }
    },
    "datePublished": new Date(post.date + " UTC").toISOString().slice(0,10),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://sohelix.com/blog/${post.slug}/`
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://sohelix.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://sohelix.com/blog/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://sohelix.com/blog/${post.slug}/`
      }
    ]
  };

  const faqSchema = post.faqs ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": post.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  const schemas: any[] = [articleSchema, breadcrumbSchema];
  if (faqSchema) schemas.push(faqSchema);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 py-12">
      <SEO 
        title={post.seo?.title || seoTitle}
        description={post.seo?.description || metaDescription}
        keywords={post.seo?.keywords}
        slug={post.slug}
        canonical={`/blog/${post.slug}/`}
        schema={schemas}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link 
            to="/blog/" 
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </motion.div>

        <article>
          <header className="mb-12">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="text-gray-300 dark:text-gray-700">•</span>
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="h-4 w-4" />
                  {Math.max(1, Math.ceil(post.content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length / 220))} min read
                </div>
              </div>

              <h1 className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl dark:text-white mb-8 leading-tight">
                {post.title}
              </h1>

              <div className="flex items-center justify-between py-6 border-y border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{post.author}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                  </div>
                </div>
                
                <button type="button" aria-label="Share article" onClick={async () => {
                  const url = "https://sohelix.com/blog/" + post.slug + "/";
                  try {
                    if (navigator.share) await navigator.share({ title: post.title, url });
                    else { await navigator.clipboard.writeText(url); setShareStatus("Link copied"); }
                  } catch (error) { if (!(error instanceof DOMException && error.name === "AbortError")) setShareStatus(url); }
                }} className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
              <p role="status" className="text-sm break-all">{shareStatus}</p>
            </motion.div>
          </header>

          {post.image && <img src={post.image} alt={post.title} width={1200} height={630} decoding="async" fetchPriority="high" className="mb-10 w-full h-auto rounded-2xl" />}

          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="prose prose-lg prose-blue dark:prose-invert max-w-none"
          >
            <div dangerouslySetInnerHTML={{ __html: post.content.replace(/href="(\/(?:tools|blog)\/[^"\/?#]+)"/g, 'href="$1/"') }} />
          </motion.div>

          {guideTool && <section className="mt-8 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-xl font-bold">{TOOL_GUIDES[guideTool.id].title}</h2>
            <p className="my-3">{TOOL_GUIDES[guideTool.id].example}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{TOOL_GUIDES[guideTool.id].note}</p>
            <Link className="inline-block mt-4 font-bold text-blue-700 dark:text-blue-300 underline" to={'/tools/' + guideTool.slug + '/'}>Open {guideTool.name}</Link>
          </section>}
          {related.length > 0 && <section className="mt-8"><h2 className="text-xl font-bold mb-3">Related guides</h2><ul className="space-y-2">{related.map(item => <li key={item.slug}><Link className="text-blue-700 dark:text-blue-300 underline" to={'/blog/' + item.slug + '/'}>{item.title}</Link></li>)}</ul></section>}
          <footer className="mt-16 pt-12 border-t border-gray-100 dark:border-gray-800">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Enjoyed this article?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Explore more tools and guides on Sohelix to boost your productivity.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  to="/" 
                  className="px-8 py-3 rounded-2xl bg-blue-600 text-white font-bold shadow-xl shadow-blue-500/30 hover:bg-blue-700 transition-all"
                >
                  Browse All Tools
                </Link>
                <Link 
                  to="/blog/" 
                  className="px-8 py-3 rounded-2xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                >
                  More Articles
                </Link>
              </div>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};

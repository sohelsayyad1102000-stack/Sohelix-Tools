import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { NotFound } from './NotFound';
import { TOOL_DIRECTORY as TOOLS } from '../constants/directory';
import { CATEGORY_WORKFLOWS } from '../constants/seoClusters';
import { CATEGORY_INFO } from '../constants/categories';
import { ToolCard } from '../components/ToolCard';
import { ChevronRight } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const categoryInfo = slug && CATEGORY_INFO[slug] ? CATEGORY_INFO[slug] : null;
  const categoryTools = TOOLS.filter(tool => tool.category === slug);

  if (!categoryInfo || categoryTools.length === 0) {
    return <NotFound />;
  }

  const Icon = categoryInfo.icon;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <SEO
        title={categoryInfo.title}
        description={categoryInfo.description}
        slug={slug}
        canonical={`/categories/${slug}/`}
        schema={[{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://sohelix.com/"},{"@type":"ListItem","position":2,"name":categoryInfo.title,"item":`https://sohelix.com/categories/${slug}/`}]},{"@context":"https://schema.org","@type":"ItemList","itemListElement":categoryTools.map((tool,i)=>({"@type":"ListItem","position":i+1,"name":tool.name,"url":`https://sohelix.com/tools/${tool.slug}/`}))}]}
      />

      <div className="container mx-auto px-4 max-w-7xl py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900 dark:text-white">
            {categoryInfo.title.replace('Free ', '').replace(' Online', '')}
          </span>
        </nav>

        {/* Category Header & SEO Content */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-6 text-blue-600 dark:text-blue-400">
            <Icon className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
            {categoryInfo.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            {categoryInfo.content}
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
        <section className="mt-14 space-y-8" aria-label="Tool workflows">
          <h2 className="text-2xl font-bold">Choose the right tool for your task</h2>
          {CATEGORY_WORKFLOWS[slug!]?.map(workflow => (
            <article key={workflow.heading} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
              <h3 className="text-xl font-bold mb-3">{workflow.heading}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{workflow.description}</p>
              <ul className="flex gap-3 flex-wrap">
                {workflow.ids.map(id=>TOOLS.find(t=>t.id===id)).filter((t):t is typeof TOOLS[number]=>!!t).map(t=><li key={t.id}><Link className="text-blue-600 dark:text-blue-300 underline" to={`/tools/${t.slug}/`}>{t.name}</Link></li>)}
                {workflow.article && <li><Link className="text-blue-600 dark:text-blue-300 underline" to={`/blog/${workflow.article}/`}>Read the guide</Link></li>}
              </ul>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};

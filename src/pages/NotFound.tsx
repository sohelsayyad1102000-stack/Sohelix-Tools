import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
export function NotFound() {
  return <section className="mx-auto max-w-2xl px-4 py-20 text-center">
    <SEO title="Page not found" description="This Sohelix page could not be found." canonical="/404/" noindex />
    <h1 className="text-4xl font-black mb-4">Page not found</h1>
    <p className="text-gray-600 dark:text-gray-400 mb-8">This page may have moved or the address may be incorrect. Find the tool you need in our directory.</p>
    <Link className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white" to="/">Browse all tools</Link>
  </section>;
}

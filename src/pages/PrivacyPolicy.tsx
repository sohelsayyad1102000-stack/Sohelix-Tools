import React from 'react';
import { SEO } from '../components/SEO';

export const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <SEO 
        title="Privacy Policy - Sohelix"
        description="Learn how Sohelix protects your privacy. We offer transparent file handling, browser-based processing and third-party services."
      />

      <div className="container mx-auto max-w-4xl">
        <div className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800">
          <header className="mb-12 border-b border-gray-100 dark:border-gray-800 pb-8">
            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">Privacy Policy</h1>
            <p className="text-gray-500 dark:text-gray-400">Last Updated: December 28, 2026</p>
          </header>
          
          <div className="prose prose-blue dark:prose-invert max-w-none space-y-8">
            {/* Trust Statement */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/30">
              <p className="text-blue-900 dark:text-blue-200 font-semibold m-0 italic">
                Most file tools process your selected files in your browser without uploading them to a Sohelix server.
              </p>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Privacy Overview</h2>
              <p>
                At Sohelix, your privacy is our top priority. We provide utility tools including image tools, PDF converters, and SEO utilities. File processing is generally performed in your browser; features that retrieve external information may make network requests.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>No Server Uploads:</strong> Browser-based file tools are designed to process selected files without requiring a server upload.</li>
                <li><strong>Browser-Based Processing:</strong> We use modern web technologies (WebAssembly, Canvas, and JavaScript) to perform many calculations and conversions locally.</li>
                <li><strong>Device privacy:</strong> Browser extensions, device settings and third-party services can affect privacy. Avoid using sensitive files on shared or untrusted devices.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. File Handling Policy</h2>
              <p>
                For files processed locally in your browser:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Zero Data Retention:</strong> We do not have a "deletion period" because we never receive your files in the first place.</li>
                <li><strong>Local processing:</strong> Sohelix does not receive files that are processed entirely on your device.</li>
                <li><strong>Self-Contained Workflow:</strong> Closing the tab ends the tool session. Downloaded files remain on your device until you delete them.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Data Collection</h2>
              <p>
                The website and its service providers may process technical or personal information to operate the service, respond to messages and, when enabled, understand aggregate usage:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Optional analytics:</strong> When you enable Google Analytics, it may process device and browser details, page views, interaction events and identifiers according to its settings.</li>
                <li><strong>Local storage and cookies:</strong> Browser storage remembers preferences, recent tools, and public exchange rates; optional analytics may use cookies or similar identifiers.</li>
                <li><strong>Contact messages:</strong> When you submit the contact form, the name, email address, subject and message you provide are sent to the contact form service and forwarded to our support inbox. We use this information to respond and manage support. Do not include passwords, identity documents or other sensitive information.</li>
                <li><strong>Hosting and security:</strong> Cloudflare Pages delivers the site; technical request information such as IP addresses, browser information and requested URLs may be processed by the hosting and security infrastructure.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Third-Party Services & Advertising</h2>
              <p>
                We partner with trusted service providers to enhance your experience and support our mission to keep tools free:
              </p>
              <ul className="list-disc list-inside space-y-2 mt-4">
                <li><strong>Cloudflare:</strong> Hosting, performance and security services. See the <a href="https://www.cloudflare.com/privacypolicy/" className="underline text-blue-600 dark:text-blue-300">Cloudflare Privacy Policy</a>.</li>
                <li><strong>FormSubmit:</strong> Our contact form submits your entered message to FormSubmit.co for email delivery. See its <a href="https://formsubmit.co/privacy.pdf" className="underline text-blue-600 dark:text-blue-300">privacy policy</a>. Contact messages can also be retained in our email inbox.</li>
                <li><strong>Google Analytics:</strong> Helps us understand how users interact with our site if you enable optional analytics.</li>
                <li><strong>Currency rate providers:</strong> ExchangeRate-API and Frankfurter receive requests for public exchange rates or selected currency pairs; entered conversion amounts are calculated locally.</li>
                <li><strong>Google AdSense:</strong> Advertising code is not currently enabled by Sohelix. If enabled in the future, Google and its advertising partners may read or set cookies, use web beacons, IP addresses or similar identifiers to deliver, measure and personalize ads, subject to applicable consent choices. See <a href="https://policies.google.com/technologies/partner-sites" className="underline text-blue-600 dark:text-blue-300">how Google uses information from partner sites and apps</a>.</li>
                <li><strong>Opting Out:</strong> Manage ad personalization at <a href="https://myadcenter.google.com/" className="underline text-blue-600 dark:text-blue-300">My Ad Center</a>. Learn more about Google advertising at <a href="https://policies.google.com/technologies/ads" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>.</li>
                <li><strong>Service providers:</strong> Technical and contact information may be shared with service providers to perform the described functions, or when legally required. Local file-processing inputs are not sent to our contact or analytics services by the tools.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Cookies Policy</h2>
              <p>
                Cookies are small files placed on your device to help us provide a better service. We use them primarily for:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Managing your session and preferences.</li>
                <li>Analyzing visitor traffic.</li>
              </ul>
              <p className="mt-4">
                Essential local storage remembers settings such as your theme and recent tools and caches dated public exchange rates for the Currency Converter. Optional Google Analytics is off until you allow it. You can change your preference at any time in Privacy choices in the footer. Our tools work if you decline analytics.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Data Security</h2>
              <p>
                We use technical safeguards but cannot guarantee absolute security:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>HTTPS Encryption:</strong> The Sohelix website is served over HTTPS.</li>
                <li><strong>Secure Servers:</strong> Cloudflare Pages provides website hosting.</li>
                <li><strong>Limited Access:</strong> Limit the information you submit and avoid using sensitive documents on shared or untrusted devices.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. User Control & Rights</h2>
              <p>
                You have the following choices:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Privacy choices:</strong> Change optional analytics using Privacy choices in the footer or clear browser storage. Where applicable, you may request access, correction or deletion of personal information by contacting us.</li>
                <li><strong>Retention:</strong> Local file inputs are not received by Sohelix. Support correspondence and technical records may be retained as needed for support, security or legal obligations; providers apply their own policies. Contact us for a specific request.</li>
                <li><strong>Data Disposal:</strong> For locally processed files, close the tool session and remove any downloaded or saved files you no longer need.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. External Links Disclaimer</h2>
              <p>
                Our website may contain links to other websites or tools that are not operated by us. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party sites or services. We encourage you to review the privacy policy of every site you visit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">9. Policy Updates</h2>
              <p>
                We may update our Privacy Policy periodically to reflect changes in our practices or legal requirements. We encourage users to check this page frequently for any changes. Where consent is required for a new use, it will be requested separately before that use is enabled.
              </p>
            </section>

            <section className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">10. Contact Information</h2>
              <p>
                For any privacy-related questions or concerns, users can contact us at:
              </p>
              <p className="mt-4">
                <span className="font-bold text-gray-900 dark:text-white">Email: </span>
                <a href="mailto:sohelix.contact@gmail.com" className="text-blue-600 font-bold hover:underline">sohelix.contact@gmail.com</a>
              </p>
              <p className="mt-2 text-gray-600 dark:text-gray-400 italic">
                Use the contact email above for a privacy question or a request concerning your information.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

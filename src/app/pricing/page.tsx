import { JsonLd } from '@/components/JsonLd';
import { PricingWorkspace } from '@/components/PricingWorkspace';
import { SITE_CONFIG } from '@/config/site-config';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
  getServiceNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Pricing, 24-Hr Pilot & GMV Leak Estimator',
  description:
    'Start with a ₹0 24-hour pilot. Estimate monthly GMV leakage across Indian marketplaces, Quick Commerce, and COD D2C. Zero auto-conversion.',
  path: '/pricing/',
});

const jsonLd = buildJsonLdGraph([
  getServiceNode(
    '/pricing/',
    'Cash Recovery Pricing & 24-Hour Pilot',
    'Pilot Option A (Free Summary), Pilot Option B (Full Contingent), plus Performance (15%-25%), Hybrid Weekly Sweep, and Flat Monthly Subscription ongoing modes.'
  ),
  {
    '@type': 'Offer',
    name: 'Pilot Option A: Free Summary Diagnostic',
    price: '0',
    priceCurrency: 'INR',
    url: `${SITE_CONFIG.siteUrl}/pricing/#pilot-request`,
  },
  {
    '@type': 'Offer',
    name: 'Pilot Option B: Full Contingent Pilot',
    price: '0',
    priceCurrency: 'INR',
    url: `${SITE_CONFIG.siteUrl}/pricing/#pilot-request`,
  },
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Pricing & Pilot', path: '/pricing/' },
  ]),
]);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="dark-surface bg-wf-navy-900 py-14 text-white lg:py-16">
        <div className="wf-container">
          <p className="inline-flex items-center rounded-full border border-sky-400/35 bg-wf-navy-800 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-wf-blue-brand">
            VERIFIED CASH RECOVERED BILLING ONLY · ₹0 UPFRONT
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Simple Commercial Models Backed by a 60-Day Clawback Shield.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Test Waterfalls risk-free with a 24-hour pilot on read-only,
            Zero-PII CSVs. Model your monthly GMV exposure below, then attach
            the estimate directly to your pilot request.
          </p>
        </div>
      </section>

      <PricingWorkspace />
    </>
  );
}

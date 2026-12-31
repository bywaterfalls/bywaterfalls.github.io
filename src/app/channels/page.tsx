import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AmberBanner } from '@/components/AmberBanner';
import { ChannelsDirectory } from '@/components/ChannelsDirectory';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG } from '@/config/site-config';
import { CHANNEL_ROWS } from '@/data/channels-data';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Channels & Claim Deadlines (17 Platforms)',
  description:
    'December 2026 Indian marketplace, Quick Commerce, 3PL, and payment-gateway claim windows across 17 platforms—from 3-day AJIO to 60-day FBA.',
  path: '/channels/',
  ogType: 'article',
});

const jsonLd = buildJsonLdGraph([
  {
    '@type': 'Dataset',
    '@id': `${SITE_CONFIG.siteUrl}/channels/#dataset`,
    name: 'Indian E-Commerce Claim & Dispute Deadlines (December 2026)',
    description:
      'Reference table of claim-filing windows, appeal cutoffs, and CSV reconciliation primitives across 17 Indian marketplaces, Quick Commerce platforms, 3PLs, and payment gateways.',
    url: `${SITE_CONFIG.siteUrl}/channels/`,
    dateModified: SITE_CONFIG.lastReviewedIso,
    creator: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
    license: `${SITE_CONFIG.siteUrl}/legal/terms/`,
    variableMeasured: CHANNEL_ROWS.map((r) => `${r.platformDisplay}: ${r.headlineWindow}`),
  },
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Channels & Deadlines', path: '/channels/' },
  ]),
]);

export default function ChannelsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="dark-surface bg-wf-navy-900 py-14 text-white lg:py-16">
        <div className="wf-container">
          <p className="inline-flex items-center rounded-full border border-sky-400/35 bg-wf-navy-800 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-wf-blue-brand">
            12-ROW / 17-PLATFORM REFERENCE · REVIEWED DECEMBER 2026
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Channels &amp; Claim Deadlines Hub
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Exact dispute cutoffs, appeal windows, evidence rules, and primary
            CSV matching keys across Indian marketplaces, Quick Commerce,
            D2C/3PL logistics, and payment gateways.
          </p>
        </div>
      </section>

      <section className="border-b border-wf-border bg-wf-surface-slate py-12">
        <div className="wf-container space-y-6">
          <AmberBanner title="December 2026 Freshness Caveat">
            Marketplaces, 3PLs, and payment gateways update claim windows,
            evidence rules (e.g., CCTV/unboxing duration), and appeal policies
            without notice. Treat this directory as an operational planning
            reference and always verify live policy terms inside your seller
            portal before filing.
          </AmberBanner>

          <ChannelsDirectory />

          <p className="text-xs text-wf-ink-muted">
            Non-affiliation notice: Amazon.in, Flipkart, Myntra, Nykaa, Meesho,
            AJIO, Blinkit, Zepto, Swiggy Instamart, Shopify, Shiprocket,
            Delhivery, XpressBees, Razorpay, Cashfree, PayU, and Stripe are
            trademarks of their respective owners. Waterfalls independently
            processes client-exported read-only CSVs.
          </p>
        </div>
      </section>

      {/* BOTTOM CONVERSION BANNER */}
      <section className="dark-surface border-b border-slate-800 bg-wf-navy-900 py-12 text-white">
        <div className="wf-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Catch 3–15 Day Claims Before They Expire
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Start a ₹0 upfront 24-hour pilot on your read-only, Zero-PII CSV
              exports.
            </p>
          </div>
          <Link
            href="/pricing/#pilot-request"
            className="wf-btn-primary-dark shrink-0 text-sm sm:text-base"
          >
            <span>Start 24-Hour Pilot</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

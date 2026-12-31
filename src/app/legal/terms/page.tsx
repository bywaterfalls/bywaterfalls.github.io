import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG } from '@/config/site-config';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Website Terms of Use',
  description:
    'Terms governing use of bywaterfalls.github.io: Sole Proprietorship disclosure, MSA precedence, illustrative models, and Bhubaneswar jurisdiction.',
  path: '/legal/terms/',
});

const jsonLd = buildJsonLdGraph([
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Terms of Use', path: '/legal/terms/' },
  ]),
]);

export default function TermsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="dark-surface bg-wf-navy-900 py-12 text-white">
        <div className="wf-container max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-wider text-wf-blue-brand">
            Legal · Effective December 2026
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Website Terms of Use</h1>
          <p className="mt-2 text-sm text-slate-300">
            Operated by {SITE_CONFIG.legalEntity} ({SITE_CONFIG.location})
          </p>
        </div>
      </section>

      <article className="bg-white py-12">
        <div className="wf-container max-w-4xl space-y-8 text-sm leading-relaxed text-wf-ink-body">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              1. Operator Disclosure
            </h2>
            <p>
              This website (<span className="font-mono text-xs">{SITE_CONFIG.siteUrl}</span>)
              is owned and operated solely by{' '}
              <strong>
                Madhav Pani, Sole Proprietor, trading as &ldquo;Waterfalls&rdquo;
              </strong>{' '}
              ({SITE_CONFIG.location}). Waterfalls is not a body corporate or
              incorporated company under the Companies Act, 2013.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              2. Precedence of Signed Agreements
            </h2>
            <p>
              Nothing published on this website constitutes a binding offer,
              service warranty, or fixed quotation. Commercial engagements,
              24-hour SLA credits (10%), 60-Day Marketplace Clawback Shield
              terms, Day-45 deletion timelines, and partner fee-share or client
              credit structures are governed exclusively by executed Master
              Services Agreements (MSA) or Partner Agreements signed between
              Waterfalls and the client or partner.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              3. Illustrative Figures &amp; Deadline Reference Disclaimer
            </h2>
            <p>
              The sample 24-hour report (₹11.42L / 21 hrs), order-ledger
              excerpts, Annex B-2 certificate specimen, and interactive GMV
              Leakage Estimator on{' '}
              <Link
                href="/pricing/#estimator"
                className="font-medium text-wf-blue-text hover:underline"
              >
                /pricing/#estimator
              </Link>{' '}
              are strictly non-binding illustrative models for planning
              demonstration. Channel claim deadlines on{' '}
              <Link
                href="/channels/"
                className="font-medium text-wf-blue-text hover:underline"
              >
                /channels/
              </Link>{' '}
              reflect December 2026 research and may be altered by platforms at
              any time without notice; always verify live portal policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              4. Trademarks &amp; Non-Affiliation
            </h2>
            <p>
              Amazon.in, Flipkart, Myntra, Nykaa, Meesho, AJIO, Blinkit, Zepto,
              Swiggy Instamart, Shopify, Shiprocket, Delhivery, XpressBees,
              Razorpay, Cashfree, PayU, and Stripe are trademarks or registered
              trademarks of their respective owners. Reference to these names
              identifies CSV export compatibility only and implies zero
              endorsement, sponsorship, or official affiliation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              5. Governing Law &amp; Exclusive Jurisdiction
            </h2>
            <p>
              These Terms of Use are governed by the laws of India. Any dispute
              arising from use of this website shall be subject to the exclusive
              jurisdiction of the competent courts located in{' '}
              <strong>Bhubaneswar, Odisha, India</strong>.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

import { AlertTriangle } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG } from '@/config/site-config';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Non-Advisory Commercial Disclaimer',
  description:
    'Waterfalls is an independent commercial CSV reconciliation service—not a CA firm under CA Act 1949, statutory auditor, tax advisor, or legal counsel.',
  path: '/legal/disclaimer/',
});

const jsonLd = buildJsonLdGraph([
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Non-Advisory Disclaimer', path: '/legal/disclaimer/' },
  ]),
]);

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="dark-surface bg-wf-navy-900 py-12 text-white">
        <div className="wf-container max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-wider text-wf-blue-brand">
            Legal &amp; Scope Boundary
          </p>
          <h1 className="mt-2 text-3xl font-semibold">
            Non-Advisory Commercial Scope Disclaimer
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Operated by {SITE_CONFIG.legalEntity} ({SITE_CONFIG.location})
          </p>
        </div>
      </section>

      <article className="bg-white py-12">
        <div className="wf-container max-w-4xl space-y-6 text-sm leading-relaxed text-wf-ink-body">
          <div className="wf-amber-banner flex items-start gap-3 p-4">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-wf-amber-text"
              aria-hidden="true"
            />
            <p>
              <strong>Explicit Non-Advisory Notice:</strong> Waterfalls is an
              independent commercial data-reconciliation and cash-recovery
              service. It is <strong>not</strong> a practicing Chartered
              Accountancy firm under the Chartered Accountants Act, 1949, and is
              not a statutory auditor, tax practitioner, GST consultant, or
              legal counsel.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              What Waterfalls Performs
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Deterministic matching of read-only, Zero-PII CSV exports across
                Order ID, SKU, AWB, UTR, settlement ID, and contracted fee
                schedules.
              </li>
              <li>
                Generation of sorted, claim-ready dispute files for review and
                self-filing by the client&apos;s own operations or finance team.
              </li>
              <li>
                Day-30 and Day-60 tie-out reconciliation strictly for verifying
                realized cash credits and applying the 60-Day Marketplace
                Clawback Shield.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              What Waterfalls Does NOT Perform
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                No statutory audit, internal audit certification, tax audit, or
                attestation opinion under the CA Act, 1949 or Companies Act,
                2013.
              </li>
              <li>
                No preparation or filing of GST returns (GSTR-1/3B/9), income
                tax returns, TDS filings, or ROC forms.
              </li>
              <li>
                No legal representation, arbitration counsel, or formal legal
                opinions regarding marketplace contracts, TDS applicability, or
                ICAI compliance. Clients and partners must verify tax and
                regulatory treatments (including Income-tax Act 2025 Sec 393(1)
                TDS and CGST Act Sec 15(3)(a) discounts) with their own
                practicing CA or legal advisor.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              Security Certification Honesty Note
            </h2>
            <p>
              Waterfalls does not currently hold third-party ISO 27001 or SOC 2
              Type II certifications and does not claim to be
              &ldquo;NIST-certified.&rdquo; Our Day-45 data destruction workflow
              is procedurally aligned with NIST SP 800-88 Rev. 2 Purge guidance.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

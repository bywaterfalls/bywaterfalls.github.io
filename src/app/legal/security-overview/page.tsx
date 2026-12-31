import { JsonLd } from '@/components/JsonLd';
import { PrintButton } from '@/components/PrintButton';
import { SITE_CONFIG } from '@/config/site-config';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: '1-Page Data Security Overview',
  description:
    'Printable executive security summary for enterprise IT onboarding packets: zero portal logins, Annex B-1 Zero-PII, Day-45 purge, and 3-hr breach SLA.',
  path: '/legal/security-overview/',
});

const jsonLd = buildJsonLdGraph([
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Security Overview', path: '/legal/security-overview/' },
  ]),
]);

export default function SecurityOverviewPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="bg-wf-surface-slate py-10">
        <div className="wf-container max-w-4xl">
          <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Enterprise IT Onboarding Packet · Printable 1-Page Summary
            </p>
            <PrintButton />
          </div>

          <div className="print-sheet wf-card bg-white p-6 sm:p-10">
            {/* Header */}
            <div className="flex flex-col justify-between gap-3 border-b-2 border-wf-navy-900 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-wf-blue-text">
                  Waterfalls · Executive Security Summary
                </p>
                <h1 className="mt-1 text-2xl font-semibold text-wf-navy-900">
                  Data Security &amp; Zero-PII Controls Overview
                </h1>
              </div>
              <div className="text-left text-xs text-wf-ink-muted sm:text-right">
                <p className="font-semibold text-wf-navy-900">
                  Reviewed: {SITE_CONFIG.lastReviewedLabel}
                </p>
                <p>{SITE_CONFIG.location}</p>
              </div>
            </div>

            {/* Key Facts Strip */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Portal Credentials', value: '0 Required' },
                { label: 'Consumer PII', value: 'Stripped (Annex B-1)' },
                { label: 'Batch Retention', value: 'Day-45 Purge' },
                { label: 'Breach Notice SLA', value: '3 Hours' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-md border border-wf-border bg-wf-surface-slate p-3"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-wf-ink-muted">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-wf-navy-900 wf-tabular">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Compact Control Table */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-wf-navy-900 text-white">
                    <th className="px-3 py-2 font-semibold">Control Area</th>
                    <th className="px-3 py-2 font-semibold">
                      Implemented Standard / Contractual Commitment
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-wf-border border border-wf-border">
                  <tr>
                    <td className="w-48 px-3 py-2.5 font-semibold text-wf-navy-900">
                      Entity &amp; Operator
                    </td>
                    <td className="px-3 py-2.5 text-wf-ink-body">
                      {SITE_CONFIG.legalEntity} ({SITE_CONFIG.location}). Not a
                      practicing CA firm, statutory auditor, or legal counsel.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-wf-navy-900">
                      Access &amp; Credential Boundary
                    </td>
                    <td className="px-3 py-2.5 text-wf-ink-body">
                      Strictly read-only CSV workflow. Zero Seller Central,
                      Flipkart, Quick Commerce, 3PL, PG, ERP, or bank logins,
                      OTPs, sub-user accounts, or API keys are accepted.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-wf-navy-900">
                      Annex B-1 Zero-PII Rule
                    </td>
                    <td className="px-3 py-2.5 text-wf-ink-body">
                      Client strips buyer/consignee name, email, phone/mobile,
                      street address, VPA, and cardholder fields before upload.
                      Verify locally at{' '}
                      <span className="font-mono text-[11px]">
                        /security/#zero-pii
                      </span>
                      .
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-wf-navy-900">
                      Processing &amp; AI Governance
                    </td>
                    <td className="px-3 py-2.5 text-wf-ink-body">
                      Deterministic Order-ID, SKU, AWB, and UTR reconciliation.
                      Explicit contractual ban on training public or third-party
                      AI/ML models on client data.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-wf-navy-900">
                      Day-45 Cryptographic Purge
                    </td>
                    <td className="px-3 py-2.5 text-wf-ink-body">
                      Batch CSVs destroyed on Day 45 (or earlier on written
                      request) via cryptographic erasure aligned with NIST SP
                      800-88 Rev. 2 Purge guidance. Annex B-2 Certificate with
                      pre-purge SHA-256 digest &amp; IST NTP timestamp issued.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-wf-navy-900">
                      Logging &amp; Indian Law
                    </td>
                    <td className="px-3 py-2.5 text-wf-ink-body">
                      365-day India-hosted zero-PII operational logs (exceeds
                      CERT-In 180-day baseline; aligned with DPDP Rules 2025
                      1-year requirement, May 13, 2027 enforcement).
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-wf-navy-900">
                      Incident Notification
                    </td>
                    <td className="px-3 py-2.5 text-wf-ink-body">
                      Contractual 3-hour client breach notice SLA (aligned ahead
                      of CERT-In 6-hour and DPB 72-hour statutory timelines).
                    </td>
                  </tr>
                  <tr className="bg-wf-amber-bg">
                    <td className="px-3 py-2.5 font-semibold text-wf-navy-900">
                      External Certifications
                    </td>
                    <td className="px-3 py-2.5 text-wf-amber-text">
                      <strong>Honest Disclosure:</strong> Waterfalls does not
                      currently hold third-party ISO 27001 or SOC 2 Type II
                      certifications and does not claim to be NIST-certified.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Contacts */}
            <div className="mt-5 flex flex-wrap justify-between gap-4 border-t border-wf-border pt-4 text-xs text-wf-ink-body">
              <div>
                <p className="font-semibold text-wf-navy-900">
                  Security &amp; Grievance Contact
                </p>
                <p>
                  Madhav Pani ·{' '}
                  <span className="font-mono text-[11px]">
                    {SITE_CONFIG.securityEmail}
                  </span>
                </p>
              </div>
              <div className="sm:text-right">
                <p className="font-semibold text-wf-navy-900">
                  Exclusive Jurisdiction
                </p>
                <p>Laws of India · Bhubaneswar, Odisha</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

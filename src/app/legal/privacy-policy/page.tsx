import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG } from '@/config/site-config';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Privacy Policy & DPDP Notice',
  description:
    'How Waterfalls handles website contact data vs. Annex B-1 Zero-PII CSVs under IT Act Sec 43A, SPDI Rules 2011, and DPDP Act 2023 / Rules 2025.',
  path: '/legal/privacy-policy/',
});

const jsonLd = buildJsonLdGraph([
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/legal/privacy-policy/' },
  ]),
]);

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="dark-surface bg-wf-navy-900 py-12 text-white">
        <div className="wf-container max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-wider text-wf-blue-brand">
            Legal &amp; Data Protection · Effective December 2026
          </p>
          <h1 className="mt-2 text-3xl font-semibold">
            Privacy Policy &amp; DPDP Act Notice
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Operated by {SITE_CONFIG.legalEntity} ({SITE_CONFIG.location})
          </p>
        </div>
      </section>

      <article className="bg-white py-12">
        <div className="wf-container max-w-4xl space-y-8 text-sm leading-relaxed text-wf-ink-body">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              1. Regulatory Scope (IT Rules 2011 &amp; DPDP Act 2023 / Rules 2025)
            </h2>
            <p>
              This Privacy Policy is published to comply with Section 43A of
              the Information Technology Act, 2000, the Information Technology
              (Reasonable Security Practices and Procedures and Sensitive
              Personal Data or Information) Rules, 2011 (SPDI Rules), and the
              Digital Personal Data Protection Act, 2023 together with the DPDP
              Rules, 2025 (full operational enforcement milestone: May 13,
              2027).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              2. Two Distinct Data Categories
            </h2>
            <div className="overflow-x-auto rounded-lg border border-wf-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-wf-surface-slate text-xs uppercase text-wf-ink-muted">
                  <tr>
                    <th className="border-b border-wf-border px-4 py-3">Category</th>
                    <th className="border-b border-wf-border px-4 py-3">Examples</th>
                    <th className="border-b border-wf-border px-4 py-3">Retention &amp; Handling</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-wf-border">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-wf-navy-900">
                      Website &amp; Business Contact Data
                    </td>
                    <td className="px-4 py-3">
                      Work email, WhatsApp number, brand name, GMV band, and
                      partner registration emails submitted voluntarily.
                    </td>
                    <td className="px-4 py-3">
                      Used strictly to respond to pilot, partner, or KYC
                      inquiries. Never sold or rented to brokers or ad networks.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-wf-navy-900">
                      Client Commercial CSV Exports (Annex B-1)
                    </td>
                    <td className="px-4 py-3">
                      Order IDs, SKUs, AWBs, UTRs, settlements, fees, GST
                      rates—stripped of buyer names, emails, phones, addresses,
                      VPAs, and cardholder data before upload.
                    </td>
                    <td className="px-4 py-3">
                      Zero-PII by design. Cryptographically purged on Day 45
                      (aligned with NIST SP 800-88 Rev. 2 Purge guidance) with
                      an Annex B-2 SHA-256 certificate. 365-day zero-PII access
                      logs retained in India.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-wf-ink-muted">
              Note: The interactive CSV Header Checker on{' '}
              <Link
                href="/security/#zero-pii"
                className="font-medium text-wf-blue-text hover:underline"
              >
                /security/#zero-pii
              </Link>{' '}
              and the GMV Estimator on{' '}
              <Link
                href="/pricing/#estimator"
                className="font-medium text-wf-blue-text hover:underline"
              >
                /pricing/#estimator
              </Link>{' '}
              execute 100% locally in your browser; zero file bytes or estimator
              inputs leave your device unless you submit a form.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              3. Accidental PII Transmission &amp; No-AI-Training Rule
            </h2>
            <p>
              Clients are contractually instructed under Annex B-1 never to
              transmit end-consumer personal data or portal credentials. If any
              file containing inadvertent consumer PII is received, Waterfalls
              quarantines and destroys the file promptly and requests a clean
              PII-stripped re-export. Client CSVs are never used to train public
              or third-party AI/ML models.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-wf-navy-900">
              4. Rights of Data Principals &amp; Breach Notification
            </h2>
            <p>
              Subject to applicable law, individuals whose business contact data
              is held may request access, correction, erasure, or withdrawal of
              consent by emailing the Grievance Officer below. Verified security
              incidents affecting client data follow our contractual{' '}
              <strong>3-hour client breach notice SLA</strong> alongside
              applicable CERT-In (6-hour) and DPB (72-hour) reporting timelines.
            </p>
          </section>

          <section className="rounded-lg border border-wf-border bg-wf-surface-slate p-5">
            <h2 className="text-base font-semibold text-wf-navy-900">
              5. Grievance Officer (IT Rules 2011 / DPDP Act 2023)
            </h2>
            <p className="mt-2">
              <strong>Name:</strong> Madhav Pani (Sole Proprietor, trading as
              &ldquo;Waterfalls&rdquo;)
              <br />
              <strong>Location:</strong> {SITE_CONFIG.location}
              <br />
              <strong>Email:</strong>{' '}
              <a
                href={`mailto:${SITE_CONFIG.privacyEmail}`}
                className="font-mono text-xs text-wf-blue-text hover:underline"
              >
                {SITE_CONFIG.privacyEmail}
              </a>
              <br />
              <strong>Response SLA:</strong> Acknowledgement within 24 hours;
              grievance resolution within applicable statutory timelines.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

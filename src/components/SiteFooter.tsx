import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import {
  LEGAL_FOOTER_DISCLOSURE,
  SITE_CONFIG,
  getWhatsAppHref,
} from '@/config/site-config';

export function SiteFooter() {
  const whatsapp = getWhatsAppHref(
    'Hi Waterfalls Pilot Desk — I would like to discuss a 24-hour read-only CSV audit.'
  );

  return (
    <footer className="dark-surface bg-wf-navy-900 text-slate-300 no-print">
      <div className="wf-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex">
              <BrandMark inverted />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              24-hour marketplace, Quick Commerce, 3PL/COD, and payment-gateway
              cash recovery and reconciliation via read-only, Zero-PII CSV
              exports.
            </p>
            <p className="rounded-lg border border-slate-700/80 bg-wf-navy-800 p-3 text-xs leading-relaxed text-slate-200">
              Commercial data-reconciliation service. Not a practicing Chartered
              Accountancy firm, statutory auditor, or legal counsel.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Platform &amp; Proof
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#how-it-works" className="hover:text-wf-blue-brand">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/channels/" className="hover:text-wf-blue-brand">
                  Channels &amp; Claim Deadlines
                </Link>
              </li>
              <li>
                <Link href="/#sample-report" className="hover:text-wf-blue-brand">
                  Sample 24-Hr Report
                </Link>
              </li>
              <li>
                <Link href="/pricing/#estimator" className="hover:text-wf-blue-brand">
                  GMV Leak Estimator
                </Link>
              </li>
              <li>
                <Link href="/pricing/" className="hover:text-wf-blue-brand">
                  Pricing &amp; 24-Hr Pilot
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Trust &amp; Partnerships
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/security/" className="hover:text-wf-blue-brand">
                  Security &amp; Trust Center
                </Link>
              </li>
              <li>
                <Link href="/security/#zero-pii" className="hover:text-wf-blue-brand">
                  Zero-PII Column Guide
                </Link>
              </li>
              <li>
                <Link href="/security/#deletion" className="hover:text-wf-blue-brand">
                  Day-45 Deletion Protocol
                </Link>
              </li>
              <li>
                <Link href="/partners/" className="hover:text-wf-blue-brand">
                  Universal Partner Program
                </Link>
              </li>
              <li>
                <Link href="/partners/#icai-track" className="hover:text-wf-blue-brand">
                  ICAI-Safe Client Credit Track
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Governance &amp; Direct Desk
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/contact/" className="hover:text-wf-blue-brand">
                  Contact &amp; Pilot Desk
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/security-overview/"
                  className="hover:text-wf-blue-brand"
                >
                  Data Security Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/privacy-policy/"
                  className="hover:text-wf-blue-brand"
                >
                  Privacy Policy &amp; DPDP Notice
                </Link>
              </li>
              <li>
                <Link href="/legal/terms/" className="hover:text-wf-blue-brand">
                  Website Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/disclaimer/"
                  className="hover:text-wf-blue-brand"
                >
                  Non-Advisory Disclaimer
                </Link>
              </li>
            </ul>
            <div className="mt-4 space-y-1.5 border-t border-slate-700/80 pt-3 text-xs text-slate-300">
              <p>
                Email:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-wf-blue-brand hover:underline"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
              <p>
                Desk:{' '}
                <a
                  href={whatsapp.href}
                  target={whatsapp.isConfigured ? '_blank' : undefined}
                  rel={whatsapp.isConfigured ? 'noopener noreferrer' : undefined}
                  className="text-wf-emerald-darkmode hover:underline"
                >
                  {whatsapp.isConfigured
                    ? `WhatsApp (${whatsapp.label})`
                    : 'WhatsApp Desk (email fallback)'}
                </a>
              </p>
              <p className="text-slate-400">{SITE_CONFIG.shortLocation}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-[#08172B]">
        <div className="wf-container py-5">
          <p className="text-[12px] leading-relaxed text-[#94A3B8]">
            {LEGAL_FOOTER_DISCLOSURE}
          </p>
        </div>
      </div>
    </footer>
  );
}

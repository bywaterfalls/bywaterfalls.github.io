import Link from 'next/link';
import { ArrowRight, ShieldAlert, ShieldCheck, Terminal } from 'lucide-react';
import { CsvHeaderChecker } from '@/components/CsvHeaderChecker';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG } from '@/config/site-config';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
  getServiceNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Security & Trust Center — Zero-PII',
  description:
    'Zero portal logins, Annex B-1 PII stripping, local CSV Header Checker, Day-45 cryptographic purge, CERT-In 2022 and DPDP Rules 2025 alignment.',
  path: '/security/',
});

const jsonLd = buildJsonLdGraph([
  getServiceNode(
    '/security/',
    'Zero-Login, Zero-PII Reconciliation Security Architecture',
    'Read-only CSV workflow with zero portal passwords, Annex B-1 PII stripping, Day-45 cryptographic purge aligned with NIST SP 800-88 Rev. 2 Purge guidance, and 3-hour breach notice SLA.'
  ),
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Security & Trust Center', path: '/security/' },
  ]),
]);

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="dark-surface bg-wf-navy-900 py-14 text-white lg:py-16">
        <div className="wf-container">
          <p className="inline-flex items-center rounded-full border border-emerald-400/35 bg-wf-navy-800 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-wf-emerald-darkmode">
            SECURITY BY ELIMINATION · ANNEX B-1 &amp; B-2 CONTROLS
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Security by Elimination: We Cannot Compromise Credentials or Consumer
            PII We Never Hold.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Instead of asking for Seller Central sub-user logins, OTPs, bank
            feeds, or consumer addresses, Waterfalls processes strictly
            read-only, PII-stripped CSV exports—and purges every batch on Day 45
            with a verifiable SHA-256 certificate.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold">
            {[
              '0 Portal Passwords',
              'Day-45 Cryptographic Purge',
              '365-Day India Access Logs',
              '3-Hr Breach Notice SLA',
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-slate-600 bg-wf-navy-800 px-3.5 py-1.5 text-wf-emerald-darkmode"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL SCHEMATIC */}
      <section className="border-b border-wf-border bg-white py-14">
        <div className="wf-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
                Architecture Schematic
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
                Zero-Login Credential Boundary (&ldquo;Client Walled Garden&rdquo;)
              </h2>
            </div>
            <Link
              href="/legal/security-overview/"
              className="wf-btn-secondary-light text-xs sm:text-sm"
            >
              Printable 1-Page Security Overview
            </Link>
          </div>

          <div className="wf-card overflow-x-auto bg-wf-surface-slate p-4 sm:p-6">
            <svg
              viewBox="0 0 1040 270"
              className="h-auto w-full min-w-[720px]"
              role="img"
              aria-label="Zero-Login Credential Boundary diagram showing Client Walled Garden keeping passwords and OTPs internal, passing through the Annex B-1 Zero-PII CSV Export Gate to the Waterfalls Ephemeral Workspace, returning Order-ID Claim CSVs for client self-filing, followed by Day-30 and Day-60 tie-out and Day-45 cryptographic purge"
            >
              <defs>
                <marker
                  id="arrow-blue"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 Z" fill="#0369A1" />
                </marker>
                <marker
                  id="arrow-emerald"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 Z" fill="#047857" />
                </marker>
              </defs>

              {/* Node 1: Client Walled Garden */}
              <rect
                x="12"
                y="24"
                width="245"
                height="208"
                rx="10"
                fill="#FFFFFF"
                stroke="#0B1F3A"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <rect x="26" y="38" width="160" height="22" rx="4" fill="#0B1F3A" />
              <text
                x="106"
                y="53"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="600"
              >
                CLIENT WALLED GARDEN
              </text>
              <text x="26" y="82" fill="#0B1F3A" fontSize="11.5" fontWeight="600">
                Amazon.in · Flipkart · Q-Comm
              </text>
              <text x="26" y="100" fill="#0B1F3A" fontSize="11.5" fontWeight="600">
                Shopify · 3PLs · Gateways · Bank
              </text>
              <rect
                x="26"
                y="118"
                width="217"
                height="50"
                rx="6"
                fill="#FEF2F2"
                stroke="#FCA5A5"
              />
              <text x="38" y="138" fill="#B91C1C" fontSize="10.5" fontWeight="600">
                NO CREDENTIALS EXIT BOUNDARY
              </text>
              <text x="38" y="154" fill="#7F1D1D" fontSize="9.5">
                Passwords · OTPs · API Tokens · Sub-Users
              </text>
              <text x="26" y="196" fill="#475569" fontSize="10">
                Client ops exports read-only CSVs &amp;
              </text>
              <text x="26" y="211" fill="#475569" fontSize="10">
                self-files approved claims internally.
              </text>

              {/* Arrow 1 -> 2 */}
              <line
                x1="257"
                y1="108"
                x2="306"
                y2="108"
                stroke="#0369A1"
                strokeWidth="2"
                markerEnd="url(#arrow-blue)"
              />

              {/* Node 2: Annex B-1 Gate */}
              <rect
                x="312"
                y="56"
                width="168"
                height="120"
                rx="8"
                fill="#FFFBEB"
                stroke="#D97706"
                strokeWidth="1.5"
              />
              <text
                x="396"
                y="82"
                textAnchor="middle"
                fill="#B45309"
                fontSize="10"
                fontWeight="600"
              >
                ANNEX B-1 EXPORT GATE
              </text>
              <text
                x="396"
                y="102"
                textAnchor="middle"
                fill="#0B1F3A"
                fontSize="11.5"
                fontWeight="600"
              >
                Zero-PII CSV Strip
              </text>
              <text
                x="396"
                y="124"
                textAnchor="middle"
                fill="#475569"
                fontSize="9.5"
              >
                Strips Name, Email, Phone,
              </text>
              <text
                x="396"
                y="138"
                textAnchor="middle"
                fill="#475569"
                fontSize="9.5"
              >
                Address, VPA &amp; Cardholder
              </text>
              <text
                x="396"
                y="158"
                textAnchor="middle"
                fill="#047857"
                fontSize="9.5"
                fontWeight="600"
              >
                Order ID · AWB · UTR Only
              </text>

              {/* Arrow 2 -> 3 */}
              <line
                x1="480"
                y1="108"
                x2="528"
                y2="108"
                stroke="#0369A1"
                strokeWidth="2"
                markerEnd="url(#arrow-blue)"
              />

              {/* Node 3: Waterfalls Ephemeral Workspace */}
              <rect
                x="534"
                y="24"
                width="246"
                height="208"
                rx="10"
                fill="#0B1F3A"
                stroke="#1DA1F2"
                strokeWidth="1.5"
              />
              <text
                x="657"
                y="52"
                textAnchor="middle"
                fill="#1DA1F2"
                fontSize="10"
                fontWeight="600"
              >
                WATERFALLS EPHEMERAL WORKSPACE
              </text>
              <rect
                x="552"
                y="68"
                width="210"
                height="40"
                rx="6"
                fill="#132E52"
              />
              <text
                x="657"
                y="86"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="600"
              >
                24-Hr Deterministic Audit
              </text>
              <text
                x="657"
                y="100"
                textAnchor="middle"
                fill="#CBD5E1"
                fontSize="9.2"
              >
                No public AI training · Frozen Day-0 baseline
              </text>

              <rect
                x="552"
                y="120"
                width="210"
                height="40"
                rx="6"
                fill="#132E52"
              />
              <text
                x="657"
                y="138"
                textAnchor="middle"
                fill="#34D399"
                fontSize="11"
                fontWeight="600"
              >
                Day-45 Cryptographic Purge
              </text>
              <text
                x="657"
                y="152"
                textAnchor="middle"
                fill="#CBD5E1"
                fontSize="9.2"
              >
                Annex B-2 SHA-256 Destruction Certificate
              </text>

              <rect
                x="552"
                y="172"
                width="210"
                height="42"
                rx="6"
                fill="#132E52"
              />
              <text
                x="657"
                y="191"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="600"
              >
                365-Day India Zero-PII Logs
              </text>
              <text
                x="657"
                y="205"
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="9"
              >
                3-hr breach notice SLA · CERT-In &amp; DPDP aligned
              </text>

              {/* Arrow 3 -> 4 */}
              <line
                x1="780"
                y1="92"
                x2="824"
                y2="92"
                stroke="#047857"
                strokeWidth="2"
                markerEnd="url(#arrow-emerald)"
              />

              {/* Node 4: Claim Output + Self-Filing */}
              <rect
                x="830"
                y="34"
                width="198"
                height="96"
                rx="8"
                fill="#ECFDF5"
                stroke="#059669"
                strokeWidth="1.5"
              />
              <text
                x="929"
                y="60"
                textAnchor="middle"
                fill="#047857"
                fontSize="10"
                fontWeight="600"
              >
                OUTPUT TO CLIENT
              </text>
              <text
                x="929"
                y="80"
                textAnchor="middle"
                fill="#0B1F3A"
                fontSize="11.5"
                fontWeight="600"
              >
                Order-ID Claim CSV
              </text>
              <text
                x="929"
                y="100"
                textAnchor="middle"
                fill="#047857"
                fontSize="9.5"
              >
                Client team self-files inside
              </text>
              <text
                x="929"
                y="114"
                textAnchor="middle"
                fill="#047857"
                fontSize="9.5"
              >
                their own seller / 3PL portals
              </text>

              {/* Node 5: Day-30 / Day-60 Tie-Out */}
              <rect
                x="830"
                y="148"
                width="198"
                height="84"
                rx="8"
                fill="#FFFFFF"
                stroke="#0369A1"
                strokeWidth="1.5"
              />
              <text
                x="929"
                y="174"
                textAnchor="middle"
                fill="#0369A1"
                fontSize="10"
                fontWeight="600"
              >
                POST-FILING VERIFICATION
              </text>
              <text
                x="929"
                y="194"
                textAnchor="middle"
                fill="#0B1F3A"
                fontSize="11"
                fontWeight="600"
              >
                Day-30 / Day-60 Tie-Out
              </text>
              <text
                x="929"
                y="213"
                textAnchor="middle"
                fill="#475569"
                fontSize="9.5"
              >
                Read-only CSV + 60d Clawback Scan
              </text>

              {/* Return arrow from Node 5 to Node 3 */}
              <line
                x1="830"
                y1="192"
                x2="786"
                y2="192"
                stroke="#0369A1"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                markerEnd="url(#arrow-blue)"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ANNEX B-1 ZERO-PII TABLE + LOCAL CSV HEADER CHECKER */}
      <section
        id="zero-pii"
        className="scroll-mt-20 border-b border-wf-border bg-wf-surface-slate py-14"
      >
        <div className="wf-container space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Annex B-1 Data Minimization Schedule
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              Exact Columns to Retain vs. Strip Before Upload
            </h2>
            <div className="mt-5 overflow-x-auto rounded-lg border border-wf-border bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-wf-navy-900 text-xs uppercase tracking-wide text-slate-200">
                  <tr>
                    <th className="px-4 py-3">Platform Export</th>
                    <th className="px-4 py-3">Retain (Commercial Keys Only)</th>
                    <th className="px-4 py-3">Strip Before Upload (PII / Auth)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-wf-border">
                  {[
                    {
                      platform: 'Amazon.in (Settlement / FBA / SAFE-T)',
                      retain:
                        'order-id, settlement-id, sku, asin, transaction-type, amount, posted-date, fba-fee, shipment-id',
                      strip:
                        'buyer-name, recipient-name, buyer-email, buyer-phone-number, ship-address-1/2/3, bill-postal-code',
                    },
                    {
                      platform: 'Flipkart (Settlements / Returns / SPF)',
                      retain:
                        'order_id, order_item_id, fsn, sku, settlement_value, commission_fee, shipping_fee, return_reason, spf_id',
                      strip:
                        'customer_name, buyer_email, mobile_number, shipping_address, delivery_street, alternate_phone',
                    },
                    {
                      platform: 'Shopify + 3PLs (Delhivery / Shiprocket / XpressBees)',
                      retain:
                        'order_id, awb_code, courier_name, dead_weight, volumetric_weight, charged_weight, cod_amount, remittance_utr',
                      strip:
                        'customer_name, consignee_name, email, phone, shipping_address_street, billing_address, landmark',
                    },
                    {
                      platform: 'Payment Gateways (Razorpay / Cashfree / PayU / Stripe)',
                      retain:
                        'payment_id, order_id, amount, fee, tax, method, status, settlement_id, settlement_utr, dispute_deadline',
                      strip:
                        'email, contact_mobile, vpa, upi_id, cardholder_name, customer_billing_street, api_key / secret',
                    },
                  ].map((row) => (
                    <tr key={row.platform}>
                      <td className="px-4 py-3.5 font-semibold text-wf-navy-900">
                        {row.platform}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[11px] text-wf-emerald-text">
                        {row.retain}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[11px] text-wf-crimson-text">
                        {row.strip}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <CsvHeaderChecker />
        </div>
      </section>

      {/* DAY-45 DELETION + ANNEX B-2 CERTIFICATE */}
      <section
        id="deletion"
        className="scroll-mt-20 border-b border-wf-border bg-white py-14"
      >
        <div className="wf-container grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Lifecycle Erasure Protocol
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              Day-45 Cryptographic Purge (Annex B-2)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-wf-ink-body">
              Raw client CSV uploads are held only long enough to execute the
              24-hour audit, support Day-30 settlement tie-outs, and complete
              early dispute follow-ups. On <strong>Day 45</strong> (or earlier
              upon written request), every batch artifact is destroyed via
              cryptographic erasure procedures{' '}
              <strong>
                aligned with NIST SP 800-88 Rev. 2 Purge guidance
              </strong>
              .
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-wf-ink-body">
              <li className="flex items-start gap-2">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery"
                  aria-hidden="true"
                />
                <span>
                  Pre-purge SHA-256 digest captured and issued to client finance
                  / IT contact inside the Annex B-2 certificate.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery"
                  aria-hidden="true"
                />
                <span>
                  Zero consumer PII is retained in access logs; India-hosted
                  zero-PII operational logs remain strictly for 365 days to
                  satisfy CERT-In &amp; DPDP Rules traceability.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery"
                  aria-hidden="true"
                />
                <span>
                  Note: Waterfalls does <em>not</em> claim to be
                  &ldquo;NIST-certified.&rdquo; Our erasure process is
                  procedurally aligned with NIST SP 800-88 Rev. 2 Purge
                  guidance.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-slate-700 bg-wf-navy-900 font-mono text-xs text-slate-200">
              <div className="flex items-center justify-between border-b border-slate-700 bg-[#08172B] px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-semibold text-wf-emerald-darkmode">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  SAMPLE CERTIFICATE OF DATA DESTRUCTION (ANNEX B-2)
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
                  ILLUSTRATIVE
                </span>
              </div>
              <div className="space-y-2.5 p-5 leading-relaxed">
                <div className="flex flex-wrap justify-between gap-2 border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Batch ID</span>
                  <span className="text-white">WF-B2-2026-12-DEMO-041</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Pre-Purge SHA-256 Digest</span>
                  <span className="break-all text-wf-blue-brand">
                    9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 border-b border-slate-800 pb-2">
                  <span className="text-slate-400">IST NTP Timestamp</span>
                  <span className="text-white">2026-12-31T08:00:14+05:30 (NIC NTP)</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Destruction Method</span>
                  <span className="text-white">
                    Cryptographic Erase + Key Zeroization (NIST SP 800-88 Rev. 2 Purge aligned)
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Verification Status</span>
                  <span className="font-semibold text-wf-emerald-darkmode">
                    VERIFIED UNRECOVERABLE
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 pt-1">
                  <span className="text-slate-400">Signatory</span>
                  <span className="text-slate-200">
                    Madhav Pani · Sole Proprietor, Waterfalls
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDIAN REGULATORY ALIGNMENT MATRIX */}
      <section className="border-b border-wf-border bg-wf-surface-slate py-14">
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Regulatory Posture &amp; Honest Disclosures
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              Indian Regulatory Alignment Matrix
            </h2>
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-wf-border bg-white">
            <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-wf-navy-900 text-xs uppercase tracking-wide text-slate-200">
                <tr>
                  <th className="px-4 py-3">Framework / Control</th>
                  <th className="px-4 py-3">Benchmark Requirement</th>
                  <th className="px-4 py-3">Waterfalls Implementation</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wf-border">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-wf-navy-900">
                    CERT-In Directions (2022)
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    6-hour incident reporting; 180-day ICT logs maintained within
                    India; NTP clock sync.
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    Contractual <strong>3-hour client breach notice SLA</strong>;
                    365-day India-hosted zero-PII logs; IST NTP timestamps.
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-wf-emerald-text">
                      Aligned
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-wf-navy-900">
                    DPDP Act 2023 &amp; Rules 2025
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    May 13, 2027 enforcement; 72-hr DPB breach notice; 1-year
                    minimum processing logs; up to ₹250 Cr penalty exposure.
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    PII avoided via Annex B-1 before upload; 365-day zero-PII
                    logs; named Grievance Officer (Madhav Pani,{' '}
                    {SITE_CONFIG.privacyEmail}).
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-wf-emerald-text">
                      Aligned
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-wf-navy-900">
                    Data Minimization &amp; Credential Hygiene
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    Collect only strictly necessary commercial fields; zero
                    excess access privileges.
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    Zero portal passwords, OTPs, bank logins, or API tokens.
                    Browser-local header check before upload.
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-wf-emerald-text">
                      Enforced
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-wf-navy-900">
                    No-AI-Training Governance
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    Prevent confidential commercial data leakage into external
                    or shared models.
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    Explicit contractual ban on training public or third-party
                    AI/ML models on client CSVs. Deterministic matching only.
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-wf-emerald-text">
                      Contractual
                    </span>
                  </td>
                </tr>
                <tr className="bg-wf-amber-bg/70">
                  <td className="px-4 py-3.5 font-semibold text-wf-navy-900">
                    Third-Party Certifications (ISO 27001 / SOC 2 Type II)
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    Independent external attestation audit report.
                  </td>
                  <td className="px-4 py-3.5 text-wf-ink-body">
                    <strong>Honest disclosure:</strong> Waterfalls does{' '}
                    <strong>not</strong> currently hold third-party ISO 27001 or
                    SOC 2 Type II certifications. Risk is minimized structurally
                    by zero credentials, zero PII, and Day-45 deletion.
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-wf-amber-text">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      Not Held
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-wf-border bg-white p-5">
            <p className="text-sm text-wf-ink-body">
              Security questions from IT or InfoSec? Email{' '}
              <a
                href={`mailto:${SITE_CONFIG.securityEmail}`}
                className="font-semibold text-wf-blue-text hover:underline"
              >
                {SITE_CONFIG.securityEmail}
              </a>{' '}
              or download the printable 1-page packet.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/legal/security-overview/"
                className="wf-btn-secondary-light text-sm"
              >
                Open 1-Page Summary
              </Link>
              <Link
                href="/pricing/#pilot-request"
                className="wf-btn-primary-light text-sm"
              >
                <span>Start 24-Hr Pilot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

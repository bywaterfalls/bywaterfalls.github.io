import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Lock,
  Mail,
  MessageSquare,
  Scale,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ExpiryCliffChart } from '@/components/ExpiryCliffChart';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { SampleReportWidget } from '@/components/SampleReportWidget';
import {
  PLATFORM_LIST,
  SITE_CONFIG,
  getWhatsAppHref,
} from '@/config/site-config';
import { CFO_FAQS } from '@/data/home-data';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
  getServiceNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Waterfalls — 24-Hr Zero-PII Marketplace Cash Recovery',
  description:
    'Recover 1–4% of monthly GMV expiring inside 3–30 day Indian marketplace, Quick Commerce, and 3PL claim windows via read-only Zero-PII CSVs.',
  path: '/',
});

const jsonLd = buildJsonLdGraph([
  getServiceNode(
    '/',
    '24-Hour Zero-PII Marketplace & 3PL Cash Recovery',
    'Deterministic Order-ID, AWB, and UTR forensic reconciliation on read-only, PII-stripped CSV exports with fees charged strictly on Verified Cash Recovered.'
  ),
  {
    '@type': 'Offer',
    name: '24-Hour Pilot (Option A Summary / Option B Contingent)',
    price: '0',
    priceCurrency: 'INR',
    url: `${SITE_CONFIG.siteUrl}/pricing/#pilot-request`,
    description:
      '₹0 upfront 24-hour diagnostic or full contingent pilot with zero auto-conversion.',
  },
  getBreadcrumbNode([{ name: 'Home', path: '/' }]),
  {
    '@type': 'FAQPage',
    mainEntity: CFO_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  },
]);

export default function HomePage() {
  const whatsapp = getWhatsAppHref(
    'Hi Waterfalls Pilot Desk — I want to start a 24-hour read-only Zero-PII CSV pilot.'
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* SECTION 1: HERO */}
      <section className="dark-surface bg-wf-navy-900 py-14 text-white lg:py-20">
        <div className="wf-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center rounded-full border border-sky-400/35 bg-wf-navy-800 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-wf-blue-brand">
              ZERO-LOGIN · ZERO-PII CSV EXPORTS · 24-HOUR SLA
            </p>
            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Recover the 1–4% of Monthly GMV Expiring Inside 3–30 Day
              Marketplace &amp; 3PL Claim Windows.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-[17px]">
              We convert read-only, PII-stripped CSV exports from Amazon.in,
              Flipkart, Quick Commerce, 3PLs, and payment gateways into
              Order-ID-mapped, claim-ready dispute files in 24 hours—with{' '}
              <span className="font-semibold text-white wf-tabular">
                ₹0 upfront
              </span>
              , zero portal passwords, and fees charged strictly on Verified Cash
              Recovered.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/pricing/#pilot-request"
                className="wf-btn-primary-dark text-sm sm:text-base"
              >
                <span>Start Your 24-Hour Pilot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#sample-report"
                className="wf-btn-secondary-dark text-sm sm:text-base"
              >
                Inspect Sample 24-Hr Report
              </a>
            </div>

            <p className="mt-6 border-t border-slate-700/80 pt-4 text-xs leading-relaxed text-slate-300">
              Zero Seller Central or Bank Logins · Day-45 SHA-256 Certified
              Purge · 60-Day Marketplace Clawback Shield · Mutual 15–30 Day Exit
            </p>
          </div>

          <div className="lg:col-span-5">
            <ExpiryCliffChart />
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPATIBLE READ-ONLY CSV ECOSYSTEM */}
      <section className="border-b border-wf-border bg-white py-12">
        <div className="wf-container">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
                Compatible Read-Only CSV Ecosystem
              </p>
              <h2 className="mt-1 text-xl font-semibold text-wf-navy-900 sm:text-2xl">
                17 Supported Indian Commerce, Logistics &amp; Payment Platforms
              </h2>
            </div>
            <Link
              href="/channels/"
              className="inline-flex items-center gap-1 text-sm font-medium text-wf-blue-text hover:underline"
            >
              <span>View all 12 deadline rules</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="wf-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-wf-ink-muted">
                Marketplaces (6)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PLATFORM_LIST.marketplaces.map((p) => (
                  <span
                    key={p}
                    className="rounded-md border border-wf-border bg-wf-surface-slate px-2.5 py-1 text-xs font-medium text-wf-navy-900"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="wf-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-wf-ink-muted">
                Quick Commerce (3)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PLATFORM_LIST.quickCommerce.map((p) => (
                  <span
                    key={p}
                    className="rounded-md border border-wf-border bg-wf-surface-slate px-2.5 py-1 text-xs font-medium text-wf-navy-900"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="wf-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-wf-ink-muted">
                D2C, 3PLs &amp; Gateways (8)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[...PLATFORM_LIST.d2cAnd3pl, ...PLATFORM_LIST.paymentGateways].map(
                  (p) => (
                    <span
                      key={p}
                      className="rounded-md border border-wf-border bg-wf-surface-slate px-2.5 py-1 text-xs font-medium text-wf-navy-900"
                    >
                      {p}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-wf-border bg-wf-surface-slate px-4 py-2.5 text-xs text-wf-ink-body">
            <span className="font-semibold text-wf-navy-900">
              Primary Reconciliation Primitives:
            </span>
            {[
              'order_id',
              'sub_order_id',
              'sku / asin / fsn',
              'awb_number',
              'settlement_id',
              'bank_utr',
              'hsn_gst_rate',
            ].map((k) => (
              <span
                key={k}
                className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-wf-navy-900 ring-1 ring-wf-border"
              >
                {k}
              </span>
            ))}
          </div>

          <p className="mt-3 text-xs text-wf-ink-muted">
            Non-affiliation notice: Waterfalls independently processes
            client-exported, read-only CSVs. All platform names are trademarks
            of their respective owners and do not imply endorsement, API
            partnership, or official affiliation.
          </p>
        </div>
      </section>

      {/* SECTION 3: THE EXECUTION GAP */}
      <section className="border-b border-wf-border bg-wf-surface-slate py-14">
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              The Execution Gap
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
              Why 9 of 11 Claim Windows Expire Before Monthly Close
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="wf-card border-t-4 border-t-wf-crimson-text p-6">
              <div className="flex items-center gap-2 text-wf-crimson-text">
                <XCircle className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-lg font-semibold">
                  Standard Dashboards &amp; Monthly Book Close
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-wf-ink-body">
                <li>
                  • <strong>Closes on Day 30+:</strong> AJIO (3d), Delhivery
                  damage (3d), Meesho (7d), Myntra SPF v5.1 (7d), Flipkart SPF
                  (14d), and Amazon SAFE-T (15d) have already expired.
                </li>
                <li>
                  • <strong>High-friction API/login onboarding:</strong> Requires
                  granting sub-user tokens, Seller Central credentials, or
                  lengthy IT reviews.
                </li>
                <li>
                  • <strong>Flags only—no claim file:</strong> Exports generic
                  variance totals that still take ops teams days to map down to
                  Order ID / AWB / UTR.
                </li>
                <li>
                  • <strong>Blurred fee attribution:</strong> Often counts
                  in-cycle pending payouts, auto-reimbursements, or restocked
                  units inside “value identified.”
                </li>
              </ul>
            </div>

            <div className="wf-card border-t-4 border-t-wf-emerald-text p-6">
              <div className="flex items-center gap-2 text-wf-emerald-text">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-lg font-semibold">
                  Waterfalls Zero-Login Execution
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-wf-ink-body">
                <li>
                  • <strong>24-hour SLA turnaround:</strong> Deterministic
                  reconciliation delivered before 3–15 day dispute windows slam
                  shut—backed by a 10% fee credit on SLA breach.
                </li>
                <li>
                  • <strong>Zero portal credentials:</strong> Strictly read-only,
                  Annex B-1 PII-stripped CSV exports. Your team stays inside
                  your walled garden.
                </li>
                <li>
                  • <strong>Claim-ready dispute CSVs:</strong> Every line item is
                  mapped to exact Order ID, SKU, AWB, UTR, GST impact, and
                  platform policy deadline for instant self-filing.
                </li>
                <li>
                  • <strong>Verified Cash Recovered only:</strong> Day-30 &amp;
                  Day-60 settlement CSV tie-outs plus a 60-Day Marketplace
                  Clawback Shield (100% credit or 10-day bank refund).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-b border-wf-border bg-white py-14"
      >
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              How It Works
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
              From Raw Export to Verified Cash Recovered in 3 Controlled Steps
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="wf-card p-6">
              <span className="font-mono text-xs font-semibold text-wf-blue-text">
                STEP 01 · ~15 MIN
              </span>
              <h3 className="mt-2 text-lg font-semibold text-wf-navy-900">
                Strip PII &amp; Upload
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-wf-ink-body">
                Export standard read-only settlement, return, shipment, and PG
                CSVs from your portals. Delete buyer PII columns per Annex B-1
                (test locally in our browser-only{' '}
                <Link
                  href="/security/#zero-pii"
                  className="font-medium text-wf-blue-text hover:underline"
                >
                  CSV Header Checker
                </Link>
                ). No passwords, OTPs, or API tokens leave your company.
              </p>
            </div>

            <div className="wf-card p-6">
              <span className="font-mono text-xs font-semibold text-wf-blue-text">
                STEP 02 · 24-HR SLA
              </span>
              <h3 className="mt-2 text-lg font-semibold text-wf-navy-900">
                Forensic Order-ID Audit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-wf-ink-body">
                We run deterministic, auditable matching across Order ID, AWB,
                SKU, and UTR—freezing Day-0 baseline exclusions so in-cycle
                payouts and auto-reimbursements are walled off at ₹0 fee.
                SLA-backed 24-hour delivery (10% batch fee credit on breach).
              </p>
            </div>

            <div className="wf-card p-6">
              <span className="font-mono text-xs font-semibold text-wf-blue-text">
                STEP 03 · DAY 30 / 45 / 60
              </span>
              <h3 className="mt-2 text-lg font-semibold text-wf-navy-900">
                Client Submits, Tie-Out &amp; Purge
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-wf-ink-body">
                Your ops team files claims directly using our sorted dispute CSV
                (highest-value expiring windows first). We reconcile actual bank
                credits at Day-30 &amp; Day-60 (with the 60-Day Clawback Shield)
                and cryptographically purge batch data on Day 45 with a SHA-256
                certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: 4 FORENSIC LEAKAGE BUCKETS */}
      <section
        id="leakage-buckets"
        className="scroll-mt-20 border-b border-wf-border bg-wf-surface-slate py-14"
      >
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              4 Forensic Vectors
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
              Deterministic Reconciliation Across Every Cash-Leak Channel
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              {
                num: '01',
                title: 'Unreturned Refunds, SPF, SAFE-T & Short-GRN',
                accent: 'border-l-wf-crimson-alert',
                detail:
                  'Orders refunded to buyers without warehouse return receipt, swapped/empty RTOs, missing FBA inbound units (past mandatory 14d wait), and Quick Commerce short-GRN / JBP debit-note variances.',
                keys: ['order_id', 'return_awb', 'grn_qty', 'refund_utr'],
              },
              {
                num: '02',
                title: 'Weight / Volumetric & Fee Overcharges',
                accent: 'border-l-wf-blue-text',
                detail:
                  '3PL dead-weight vs. volumetric slab mismatches, wrong FBA/marketplace product dimension tiers, excessive commission/closing fees, and misclassified shipping zones compared to contracted rate cards.',
                keys: ['sku_dims', 'billed_wt_g', 'rate_card_tier', 'fee_delta'],
              },
              {
                num: '03',
                title: 'Unsettled COD Remittances & Stuck AWBs',
                accent: 'border-l-wf-amber-text',
                detail:
                  'Shipments marked delivered without corresponding COD bank UTR remittance past T+7/T+14 cycles, duplicate RTO reverse charges, and aging AWBs stuck in transit or lost past SLA cutoffs.',
                keys: ['awb_number', 'cod_amount', 'delivery_ts', 'remit_utr'],
              },
              {
                num: '04',
                title: 'Payment Gateway MDR Drift & GST Mismatches',
                accent: 'border-l-wf-emerald-recovery',
                detail:
                  'Razorpay, Cashfree, PayU, and Stripe billed MDR exceeding agreed contract rates, missed chargeback response windows (T+3), unlinked settlement fees, and GST/TCS/TDS line-item mismatches.',
                keys: ['pg_payment_id', 'mdr_bps', 'gst_tax', 'settlement_utr'],
              },
            ].map((b) => (
              <div
                key={b.num}
                className={`wf-card border-l-4 ${b.accent} p-6`}
              >
                <span className="font-mono text-xs font-semibold text-wf-ink-muted">
                  VECTOR {b.num}
                </span>
                <h3 className="mt-1.5 text-lg font-semibold text-wf-navy-900">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-wf-ink-body">
                  {b.detail}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {b.keys.map((k) => (
                    <span
                      key={k}
                      className="rounded bg-wf-surface-slate px-2 py-0.5 font-mono text-[11px] text-wf-navy-900 ring-1 ring-wf-border"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: SAMPLE 24-HR REPORT */}
      <section
        id="sample-report"
        className="scroll-mt-20 border-b border-wf-border bg-white py-14"
      >
        <div className="wf-container">
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Deliverable Preview
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
              Inspect a Sample 24-Hour Recovery Report
            </h2>
            <p className="mt-2 text-sm text-wf-ink-muted">
              Switch between the executive summary, masked Order-ID claim
              ledger, and baseline exclusions table to see exact auditable
              output before uploading a single file.
            </p>
          </div>
          <SampleReportWidget />
        </div>
      </section>

      {/* SECTION 7: WHAT YOU NEVER PAY FOR */}
      <section className="border-b border-wf-border bg-wf-surface-slate py-14">
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-emerald-text">
              Zero-Risk Billing Standard
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
              What You Never Pay For
            </h2>
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-wf-border bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-wf-navy-900 text-xs uppercase tracking-wide text-slate-200">
                <tr>
                  <th className="px-5 py-3.5">Scenario / Outcome</th>
                  <th className="px-5 py-3.5">Contractual Treatment</th>
                  <th className="px-5 py-3.5 text-right">Fee Charged</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wf-border">
                {[
                  {
                    scenario: 'Upfront Onboarding, Pilot Setup or CSV Ingestion',
                    treatment:
                      'Zero setup fee, zero onboarding retainer, zero auto-conversion after pilot.',
                    fee: '₹0',
                  },
                  {
                    scenario: 'Flagged-Only Opportunities or Denied Claims',
                    treatment:
                      'Claims rejected by marketplaces, 3PLs, or PGs never trigger performance fees.',
                    fee: '₹0',
                  },
                  {
                    scenario: 'Routine Pending Payouts or Auto-Reimbursements',
                    treatment:
                      'Excluded in the frozen Day-0 baseline CSV before recovery attribution begins.',
                    fee: '₹0',
                  },
                  {
                    scenario: 'Found / Restocked Physical Warehouse Inventory',
                    treatment:
                      'Inventory reinstated without cash settlement or credit note is excluded.',
                    fee: '₹0',
                  },
                  {
                    scenario: '60-Day Post-Settlement Marketplace Clawbacks',
                    treatment:
                      'Any payout reversed within 60 days is credited on next invoice or refunded to bank in 10 business days.',
                    fee: '100% Credited / Refunded',
                  },
                ].map((row) => (
                  <tr key={row.scenario} className="hover:bg-wf-surface-slate/60">
                    <td className="px-5 py-4 font-semibold text-wf-navy-900">
                      {row.scenario}
                    </td>
                    <td className="px-5 py-4 text-wf-ink-body">
                      {row.treatment}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className="inline-flex whitespace-nowrap rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-wf-emerald-text wf-tabular">
                        {row.fee}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 8: SECURITY STRIP */}
      <section className="dark-surface bg-wf-navy-900 py-14 text-white">
        <div className="wf-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-wf-emerald-darkmode">
                Security by Elimination
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                Built for Enterprise IT, CFO &amp; Legal Sign-Off
              </h2>
            </div>
            <Link
              href="/security/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-wf-blue-brand hover:underline"
            >
              <span>Open Security &amp; Trust Center</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                badge: '0 Credentials',
                title: 'Zero Portal Logins',
                desc: 'No Seller Central passwords, OTPs, sub-users, bank access, or API tokens ever cross your boundary.',
              },
              {
                icon: ShieldCheck,
                badge: 'SHA-256 Purge',
                title: 'Zero-PII + Day-45 Purge',
                desc: 'Annex B-1 PII stripping before upload. Cryptographic deletion aligned with NIST SP 800-88 Rev. 2 Purge guidance.',
              },
              {
                icon: Scale,
                badge: '3-Hr Breach SLA',
                title: 'CERT-In 2022 & DPDP Rules 2025',
                desc: 'Aligned with 365-day India zero-PII logs, CERT-In 6-hr reporting readiness, and DPDP May 2027 enforcement.',
              },
              {
                icon: FileCheck2,
                badge: 'No Public AI',
                title: 'No AI Training & Zero Leakage',
                desc: 'Contractual ban on training public or third-party AI models on client CSVs. Deterministic, auditable matching.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="wf-card-dark p-5">
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-wf-emerald-darkmode"
                      aria-hidden="true"
                    />
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-wf-emerald-darkmode">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: MODULAR PRICING OVERVIEW + PARTNER CALLOUT */}
      <section className="border-b border-wf-border bg-white py-14">
        <div className="wf-container">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
                Modular Commercial Models
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
                Start with a ₹0 Pilot. Choose How You Scale.
              </h2>
            </div>
            <Link
              href="/pricing/#estimator"
              className="inline-flex items-center gap-1 text-sm font-medium text-wf-blue-text hover:underline"
            >
              <span>Estimate your monthly leak</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="wf-card flex flex-col justify-between p-6">
              <div>
                <p className="font-mono text-xs font-semibold text-wf-emerald-text">
                  MODE 1 · CONTINGENT
                </p>
                <h3 className="mt-2 text-lg font-semibold text-wf-navy-900">
                  Pure Performance
                </h3>
                <p className="mt-2 text-2xl font-semibold text-wf-navy-900 wf-tabular">
                  15%–25%
                </p>
                <p className="mt-1 text-xs text-wf-ink-muted">
                  of Verified Cash Recovered only
                </p>
                <p className="mt-3 text-sm text-wf-ink-body">
                  ₹0 fixed fee. Ideal for multi-channel D2C brands recovering
                  historical and active claim windows with zero balance-sheet
                  risk.
                </p>
              </div>
              <Link
                href="/pricing/"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-wf-blue-text hover:underline"
              >
                <span>Compare tiers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="wf-card flex flex-col justify-between border-wf-navy-900 p-6 ring-1 ring-wf-navy-900">
              <div>
                <p className="font-mono text-xs font-semibold text-wf-blue-text">
                  MODE 2 · WEEKLY SWEEP
                </p>
                <h3 className="mt-2 text-lg font-semibold text-wf-navy-900">
                  Hybrid Retainer + Share
                </h3>
                <p className="mt-2 text-2xl font-semibold text-wf-navy-900">
                  Lower % + Base
                </p>
                <p className="mt-1 text-xs text-wf-ink-muted">
                  Weekly sweeps for 3–7d expiry windows
                </p>
                <p className="mt-3 text-sm text-wf-ink-body">
                  Combines a modest monthly hygiene retainer with a reduced
                  Verified Cash Recovered share to catch AJIO, Delhivery, and
                  Myntra SPF windows before expiry.
                </p>
              </div>
              <Link
                href="/pricing/"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-wf-blue-text hover:underline"
              >
                <span>Compare tiers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="wf-card flex flex-col justify-between p-6">
              <div>
                <p className="font-mono text-xs font-semibold text-wf-ink-muted">
                  MODE 3 · FIXED FEE
                </p>
                <h3 className="mt-2 text-lg font-semibold text-wf-navy-900">
                  Flat Monthly Subscription
                </h3>
                <p className="mt-2 text-2xl font-semibold text-wf-navy-900">
                  Fixed / Batch
                </p>
                <p className="mt-1 text-xs text-wf-ink-muted">
                  Predictable OPEX · 0% rev-share
                </p>
                <p className="mt-3 text-sm text-wf-ink-body">
                  Suited for high-GMV brands (₹15 Cr+ / mo) wanting fixed
                  reconciliation pricing, Day-30/60 tie-outs, and zero
                  auto-renewal hikes.
                </p>
              </div>
              <Link
                href="/pricing/"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-wf-blue-text hover:underline"
              >
                <span>Compare tiers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg border border-sky-200 bg-[#F0F9FF] px-5 py-4 sm:flex-row sm:items-center">
            <div className="text-sm text-wf-navy-900">
              <strong className="font-semibold">
                Fractional CFO, Agency, or Practicing CA?
              </strong>{' '}
              Refer D2C brands and choose a 20% recurring cash revenue share or
              an ICAI-safe 20% upfront client fee credit (₹0 paid to CA).
            </div>
            <Link
              href="/partners/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-wf-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-wf-navy-800 sm:text-sm"
            >
              <span>Partner Program</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10: CFO FAQ ACCORDION */}
      <section className="border-b border-wf-border bg-wf-surface-slate py-14">
        <div className="wf-container max-w-4xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Finance &amp; Security FAQ
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
              Direct Answers to CFO &amp; IT Objections
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* SECTION 11: FINAL CONVERSION BAND */}
      <section className="dark-surface border-b border-slate-800 bg-wf-navy-900 py-14 text-white">
        <div className="wf-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-wf-emerald-darkmode">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>24-HOUR SLA · ₹0 UPFRONT · ZERO AUTO-CONVERSION</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Quantify Your Open Claim-Window Exposure in 24 Hours
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Upload PII-stripped CSV exports from a single channel or your full
              stack. Receive an Order-ID-mapped audit file with frozen Day-0
              exclusions.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/pricing/#pilot-request"
              className="wf-btn-primary-dark text-sm sm:text-base"
            >
              <span>Request 24-Hour Pilot</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsapp.href}
              target={whatsapp.isConfigured ? '_blank' : undefined}
              rel={whatsapp.isConfigured ? 'noopener noreferrer' : undefined}
              className="wf-btn-secondary-dark text-sm sm:text-base"
            >
              {whatsapp.isConfigured ? (
                <>
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Message Pilot Desk on WhatsApp</span>
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Pilot Desk</span>
                </>
              )}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

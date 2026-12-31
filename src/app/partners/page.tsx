import { ShieldCheck } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PartnersWorkspace } from '@/components/PartnersWorkspace';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
  getServiceNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Partner Program — Rev Share & CA Credit',
  description:
    'Fractional CFOs, D2C agencies, and practicing CAs: earn a 20% recurring revenue share or give clients an ICAI-safe 20% upfront fee credit.',
  path: '/partners/',
});

const jsonLd = buildJsonLdGraph([
  getServiceNode(
    '/partners/',
    'Waterfalls Universal Partner Program',
    'Dual-track partner program offering a 20% recurring cash revenue share (24-month tail) or an ICAI-safe 20% upfront client fee credit (₹0 paid to CA).'
  ),
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Partner Program', path: '/partners/' },
  ]),
]);

export default function PartnersPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="dark-surface bg-wf-navy-900 py-14 text-white lg:py-16">
        <div className="wf-container">
          <p className="inline-flex items-center rounded-full border border-emerald-400/35 bg-wf-navy-800 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-wf-emerald-darkmode">
            ZERO-PORTAL DEAL REGISTRATION · CORE-SCOPE NON-ENCROACHMENT
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Recover 1–4% of Your D2C Clients&apos; EBITDA—Choose 20% Recurring
            Revenue Share or an ICAI-Safe 20% Client Fee Credit.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Give your multi-channel D2C clients a zero-login, 24-hour CSV cash
            recovery desk without risking client credentials, audit
            independence, or core advisory scope.
          </p>
        </div>
      </section>

      {/* 6 PERSONA TILES */}
      <section className="border-b border-wf-border bg-white py-14">
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Designation-Agnostic Eligibility
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              Built for Every Trusted Advisor to Indian D2C Brands
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Fractional / Virtual CFOs',
                desc: 'Unlock immediate working capital and clean Day-30/60 settlement tie-outs for portfolio brands.',
              },
              {
                title: 'D2C / PPC Agencies',
                desc: 'Offset rising CAC and marketplace fee drift by turning hidden leakage back into client cash.',
              },
              {
                title: 'Practicing CAs & Statutory Auditors',
                desc: 'Use Track B (Client Fee Credit, ₹0 paid to CA) to deliver value within ICAI ethical boundaries.',
              },
              {
                title: 'E-Commerce Consultants',
                desc: 'Complement catalog, account-management, and ops retainers with deterministic reconciliation.',
              },
              {
                title: 'Freelance Connectors',
                desc: 'Simple 3-line email registration, 48-hr written lock-in confirmation, and bank UTR statements.',
              },
              {
                title: 'International Advisors',
                desc: 'Support cross-border sellers operating on Amazon.in, Flipkart, Shopify India, and Indian 3PLs.',
              },
            ].map((tile) => (
              <div key={tile.title} className="wf-card p-5">
                <h3 className="text-base font-semibold text-wf-navy-900">
                  {tile.title}
                </h3>
                <p className="mt-1.5 text-sm text-wf-ink-body">{tile.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRACK A VS TRACK B */}
      <section
        id="icai-track"
        className="scroll-mt-20 border-b border-wf-border bg-wf-surface-slate py-14"
      >
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Two Compliant Tracks
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              Track A (Revenue Share) vs. Track B (ICAI-Safe Client Fee Credit)
            </h2>
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-wf-border bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-wf-navy-900 text-xs uppercase tracking-wide text-slate-200">
                <tr>
                  <th className="px-5 py-3.5">Term</th>
                  <th className="px-5 py-3.5">Track A: Cash Revenue Share</th>
                  <th className="px-5 py-3.5">
                    Track B: ICAI-Safe Client Fee Credit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wf-border">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-wf-navy-900">
                    Intended Partners
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    Non-CA commercial partners (Agencies, Fractional CFOs,
                    Consultants, Connectors, International Advisors)
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    Practicing Chartered Accountants, CA Firms &amp; Statutory
                    Auditors
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-wf-navy-900">
                    Economic Structure
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-wf-navy-900 wf-tabular">
                    20% Cash Revenue Share to Partner
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-wf-emerald-text wf-tabular">
                    20% Upfront Direct Client Fee Credit (₹0 paid to CA)
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-wf-navy-900">
                    Duration / Payout Mode
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    24-month tail · Monthly NEFT / IMPS with bank UTR proof
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    Direct invoice discount credited upfront to client u/s
                    15(3)(a) CGST Act
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-wf-navy-900">
                    Tax / Ethical Provision
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    Income-tax Act 2025 Sec 393(1) Sl. 1(ii) — 2% TDS above
                    ₹20,000 threshold (where applicable)
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    ICAI First Schedule, Part I, Clauses 2 &amp; 3 safe harbor
                    (zero referral fee or payout to CA)
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-wf-navy-900">
                    Clawback Symmetry
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    Adjusted proportionally when client receives a 60-Day
                    Clawback Shield credit/refund
                  </td>
                  <td className="px-5 py-3.5 text-wf-ink-body">
                    Client retains full 60-Day Clawback Shield on net invoiced
                    amount
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5-STEP TIMELINE + NON-ENCROACHMENT PLEDGE */}
      <section className="border-b border-wf-border bg-white py-14">
        <div className="wf-container space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Transparent Mechanics
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              5-Step Zero-Portal Deal Registration &amp; Payout Timeline
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  step: '01',
                  title: 'Email Deal Reg',
                  desc: 'Send the 3-line intro email or submit the form below.',
                },
                {
                  step: '02',
                  title: '48-Hr Confirmation',
                  desc: 'Receive written timestamped receipt & conflict check.',
                },
                {
                  step: '03',
                  title: '120-Day Lock-In',
                  desc: 'Protected 120-day attribution + 60-day active pilot extension.',
                },
                {
                  step: '04',
                  title: '5-Day Milestones',
                  desc: 'Written updates within 5 days of pilot, MSA, and tie-out.',
                },
                {
                  step: '05',
                  title: 'Monthly Statement',
                  desc: 'Track A: statement + bank UTR proof. Track B: client credit line.',
                },
              ].map((s) => (
                <div key={s.step} className="wf-card bg-wf-surface-slate/60 p-4">
                  <span className="font-mono text-xs font-semibold text-wf-blue-text">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-wf-navy-900">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-wf-ink-body">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-emerald-300 bg-[#ECFDF5] p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-6 w-6 shrink-0 text-wf-emerald-text"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-semibold text-wf-emerald-text">
                  Core-Scope Non-Encroachment Pledge
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-wf-ink-body">
                  Waterfalls exists exclusively for deterministic marketplace,
                  Quick Commerce, 3PL/COD, and payment-gateway cash recovery and
                  reconciliation. We contractually commit never to compete with
                  your core services—we do not offer bookkeeping, statutory
                  audit, GST/tax filing, fractional CFO retainers, or paid-media
                  agency services to introduced clients.
                </p>
              </div>
            </div>
          </div>

          <PartnersWorkspace />
        </div>
      </section>
    </>
  );
}

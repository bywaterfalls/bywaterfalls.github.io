'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mail,
  MessageSquare,
  RotateCcw,
  X,
} from 'lucide-react';
import { AmberBanner } from '@/components/AmberBanner';
import {
  SITE_CONFIG,
  formatCrores,
  formatLakhs,
  getWhatsAppHref,
  hasConfiguredCalendly,
} from '@/config/site-config';
import { submitInquiry, type FormSubmitResult } from '@/lib/form-submit';
import {
  CADENCE_OPTIONS,
  CATEGORY_OPTIONS,
  GMV_STEPS_CR,
  calculateGmvLeakage,
  rebalanceChannelMix,
} from '@/lib/gmv-estimator';

type PilotChoice = 'Option A: Free Summary' | 'Option B: Full Contingent';

export function PricingWorkspace() {
  // GMV Estimator state (exact defaults from specification)
  const [gmvStepIdx, setGmvStepIdx] = useState<number>(3); // index 3 => ₹5 Cr
  const [mix, setMix] = useState<{ m: number; q: number; d: number }>({
    m: 55,
    q: 15,
    d: 30,
  });
  const [categoryId, setCategoryId] = useState<string>('fashion'); // 1.25
  const [codSharePct, setCodSharePct] = useState<number>(55);
  const [cadenceId, setCadenceId] = useState<string>('monthly'); // 1.00

  // Pilot form state
  const [contact, setContact] = useState('');
  const [brand, setBrand] = useState('');
  const [gmvBand, setGmvBand] = useState('₹1–₹5 Cr');
  const [pilotChoice, setPilotChoice] = useState<PilotChoice>(
    'Option A: Free Summary'
  );
  const [attachedSummary, setAttachedSummary] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<FormSubmitResult | null>(
    null
  );

  const gmvCr = GMV_STEPS_CR[gmvStepIdx];
  const category =
    CATEGORY_OPTIONS.find((c) => c.id === categoryId) ?? CATEGORY_OPTIONS[0];
  const cadence =
    CADENCE_OPTIONS.find((c) => c.id === cadenceId) ?? CADENCE_OPTIONS[0];

  const estimate = useMemo(
    () =>
      calculateGmvLeakage({
        gmvCr,
        marketplacePct: mix.m,
        quickCommercePct: mix.q,
        d2cPct: mix.d,
        categoryMultiplier: category.multiplier,
        codSharePct,
        cadenceMultiplier: cadence.multiplier,
      }),
    [gmvCr, mix, category.multiplier, codSharePct, cadence.multiplier]
  );

  const selectPilotAndScroll = (choice: PilotChoice) => {
    setPilotChoice(choice);
    const el = document.getElementById('pilot-request');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const attachEstimateAndScroll = () => {
    const summary = `GMV: ₹${gmvCr} Cr/mo | Mix: ${mix.m}% Mkt / ${mix.q}% Q-Comm / ${mix.d}% D2C | Cat: ${category.label} (${category.multiplier}x) | D2C COD: ${codSharePct}% | Cadence: ${cadence.label} (${cadence.multiplier}x) | Est Range: ${estimate.rLowPct.toFixed(2)}%–${estimate.rHighPct.toFixed(2)}% | Midpoint: ${formatLakhs(estimate.monthlyMidLakhs)}/mo | Annualized: ${formatCrores(estimate.annualizedCr)}/yr | Urgent ≤15d: ${formatLakhs(estimate.urgent15dLakhs)}/mo`;
    setAttachedSummary(summary);
    if (gmvCr < 1) setGmvBand('<₹1 Cr');
    else if (gmvCr <= 5) setGmvBand('₹1–₹5 Cr');
    else if (gmvCr <= 25) setGmvBand('₹5–₹25 Cr');
    else setGmvBand('₹25 Cr+');
    document
      .getElementById('pilot-request')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReset = () => {
    setGmvStepIdx(3);
    setMix({ m: 55, q: 15, d: 30 });
    setCategoryId('fashion');
    setCodSharePct(55);
    setCadenceId('monthly');
  };

  const handlePilotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const subject = `24-Hr Pilot Request (${pilotChoice}) — ${brand}`;
    const bodyText = [
      `Brand / Company: ${brand}`,
      `Work Email / WhatsApp: ${contact}`,
      `Monthly GMV Band: ${gmvBand}`,
      `Pilot Choice: ${pilotChoice}`,
      attachedSummary
        ? `Attached Estimator Model (Illustrative): ${attachedSummary}`
        : 'Attached Estimator Model: None',
      '',
      'Note: Please share Annex B-1 read-only CSV instructions. No passwords or buyer PII will be sent.',
    ].join('\n');

    const res = await submitInquiry({
      recipientEmail: SITE_CONFIG.contactEmail,
      subject,
      fields: {
        brand,
        contact,
        gmvBand,
        pilotChoice,
        estimatorSummary: attachedSummary || 'Not attached',
      },
      bodyText,
    });
    setSubmitResult(res);
    setSubmitting(false);
  };

  const whatsapp = getWhatsAppHref(
    `Hi Waterfalls Pilot Desk — Requesting ${pilotChoice} for ${brand || 'our D2C brand'} (GMV Band: ${gmvBand}).${attachedSummary ? ` Estimator: ${attachedSummary}` : ''}`
  );
  const calendlyLive = hasConfiguredCalendly();

  return (
    <>
      {/* PILOT OPTIONS */}
      <section className="border-b border-wf-border bg-white py-14">
        <div className="wf-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-emerald-text">
              Zero-Risk Entry · Zero Auto-Conversion
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
              Start with a 24-Hour Pilot (₹0 Upfront)
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Option A */}
            <div className="wf-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-wf-blue-text">
                    PILOT OPTION A
                  </span>
                  <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-wf-emerald-text wf-tabular">
                    ₹0 Total Fee
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-wf-navy-900">
                  Free Summary Diagnostic
                </h3>
                <p className="mt-2 text-sm text-wf-ink-body">
                  Validate leakage scale across one or more channels before
                  committing to any ongoing agreement.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-wf-ink-body">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                    <span>24-hour SLA executive summary across the 4 forensic buckets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                    <span>Frozen Day-0 baseline exclusion counts (billed at ₹0)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                    <span>No credit card, no auto-conversion, Day-45 purge + SHA-256 certificate</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => selectPilotAndScroll('Option A: Free Summary')}
                className="wf-btn-secondary-light mt-6 w-full text-sm font-semibold text-wf-navy-900"
              >
                Select Option A (Free Summary)
              </button>
            </div>

            {/* Option B */}
            <div className="wf-card flex flex-col justify-between border-wf-navy-900 p-6 ring-1 ring-wf-navy-900">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-wf-emerald-text">
                    PILOT OPTION B · RECOMMENDED
                  </span>
                  <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-wf-emerald-text wf-tabular">
                    ₹0 Upfront
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-wf-navy-900">
                  Full Contingent Pilot
                </h3>
                <p className="mt-2 text-sm text-wf-ink-body">
                  Receive the complete Order-ID / AWB / UTR dispute CSV in 24
                  hours so your ops team can capture expiring claims immediately.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-wf-ink-body">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                    <span>Complete claim-ready dispute file mapped to Order IDs &amp; AWBs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                    <span>90-day attribution window; charged only on Verified Cash Recovered</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                    <span>Zero auto-conversion + full 60-Day Marketplace Clawback Shield</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => selectPilotAndScroll('Option B: Full Contingent')}
                className="wf-btn-primary-light mt-6 w-full text-sm"
              >
                <span>Select Option B (Full Contingent)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Ongoing Live Modes */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-wf-navy-900">
              Ongoing Live Engagement Modes (Post-Pilot)
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  tag: 'MODE 1',
                  name: 'Performance (15%–25%)',
                  price: '15%–25% of Cash',
                  desc: 'Pure contingent share on Verified Cash Recovered. ₹0 fixed monthly cost, ₹0 on denied/flagged/excluded items, Day-30 & Day-60 tie-outs.',
                  best: 'Brands recovering historical backlogs & wanting pure upside alignment.',
                },
                {
                  tag: 'MODE 2',
                  name: 'Hybrid Weekly Sweep',
                  price: 'Lower % + Base',
                  desc: 'Modest recurring hygiene retainer paired with a reduced performance share. Weekly CSV runs catch 3–7d AJIO, Delhivery, and Myntra SPF deadlines.',
                  best: 'Multi-channel brands ₹3–₹25 Cr/mo with heavy marketplace returns.',
                },
                {
                  tag: 'MODE 3',
                  name: 'Flat Monthly Subscription',
                  price: 'Fixed OPEX',
                  desc: 'Predictable monthly fee with 0% revenue share. Includes 24-hr SLA runs, Day-30/60 tie-outs, Day-45 Annex B-2 purges, and zero auto-renewal hikes.',
                  best: 'High-volume brands (₹15 Cr+/mo) preferring fixed finance budgeting.',
                },
              ].map((m) => (
                <div key={m.tag} className="wf-card bg-wf-surface-slate/50 p-5">
                  <span className="font-mono text-xs font-semibold text-wf-blue-text">
                    {m.tag}
                  </span>
                  <h4 className="mt-1.5 text-base font-semibold text-wf-navy-900">
                    {m.name}
                  </h4>
                  <p className="mt-1 text-lg font-semibold text-wf-emerald-text wf-tabular">
                    {m.price}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-wf-ink-body">
                    {m.desc}
                  </p>
                  <p className="mt-3 border-t border-wf-border pt-2.5 text-xs text-wf-ink-muted">
                    <strong>Best for:</strong> {m.best}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE GMV LEAKAGE ESTIMATOR */}
      <section
        id="estimator"
        className="scroll-mt-20 border-b border-wf-border bg-wf-surface-slate py-14"
      >
        <div className="wf-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
                Interactive Planning Model
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900 sm:text-3xl">
                Estimated Monthly GMV Leakage Calculator
              </h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-wf-border bg-white px-3 py-1.5 text-xs font-semibold text-wf-ink-muted hover:text-wf-navy-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Controls */}
            <div className="wf-card space-y-6 p-5 sm:p-6 lg:col-span-7">
              {/* 1. Monthly GMV */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="est-gmv-slider"
                    className="text-sm font-semibold text-wf-navy-900"
                  >
                    1. Monthly GMV (₹ Cr)
                  </label>
                  <span className="font-mono text-lg font-semibold text-wf-blue-text wf-tabular">
                    ₹{gmvCr} Cr / mo
                  </span>
                </div>
                <input
                  id="est-gmv-slider"
                  type="range"
                  min={0}
                  max={GMV_STEPS_CR.length - 1}
                  step={1}
                  value={gmvStepIdx}
                  onChange={(e) => setGmvStepIdx(Number(e.target.value))}
                  className="wf-slider mt-3"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-wf-ink-muted wf-tabular">
                  {GMV_STEPS_CR.map((val) => (
                    <span key={val}>{val}</span>
                  ))}
                </div>
              </div>

              {/* 2. Channel Mix (linked auto-balancing) */}
              <div className="space-y-3 border-t border-wf-border pt-5">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-semibold text-wf-navy-900">
                    2. Channel Mix (auto-balances to 100%)
                  </p>
                  <span className="font-mono text-xs font-semibold text-wf-emerald-text wf-tabular">
                    Sum: {mix.m + mix.q + mix.d}%
                  </span>
                </div>

                {[
                  {
                    key: 'm' as const,
                    id: 'est-mix-mkt',
                    label: 'Marketplaces (Amazon, Flipkart, Myntra, etc.)',
                    val: mix.m,
                  },
                  {
                    key: 'q' as const,
                    id: 'est-mix-qc',
                    label: 'Quick Commerce (Blinkit, Zepto, Instamart)',
                    val: mix.q,
                  },
                  {
                    key: 'd' as const,
                    id: 'est-mix-d2c',
                    label: 'Own D2C (Shopify + 3PLs + PG)',
                    val: mix.d,
                  },
                ].map((ch) => (
                  <div key={ch.key}>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor={ch.id} className="font-medium text-wf-ink-body">
                        {ch.label}
                      </label>
                      <span className="font-mono font-semibold text-wf-navy-900 wf-tabular">
                        {ch.val}%
                      </span>
                    </div>
                    <input
                      id={ch.id}
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={ch.val}
                      onChange={(e) =>
                        setMix((prev) =>
                          rebalanceChannelMix(ch.key, Number(e.target.value), prev)
                        )
                      }
                      className="wf-slider mt-1.5"
                    />
                  </div>
                ))}
              </div>

              {/* 3. Category */}
              <div className="border-t border-wf-border pt-5">
                <label
                  htmlFor="est-category"
                  className="block text-sm font-semibold text-wf-navy-900"
                >
                  3. Primary Category
                </label>
                <select
                  id="est-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-wf-border bg-white px-3 py-2 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label} ({cat.multiplier.toFixed(2)}× multiplier)
                    </option>
                  ))}
                </select>
              </div>

              {/* 4. D2C COD Share */}
              <div className="border-t border-wf-border pt-5">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="est-cod-slider"
                    className="text-sm font-semibold text-wf-navy-900"
                  >
                    4. D2C Cash-on-Delivery (COD) Share
                  </label>
                  <span className="font-mono text-sm font-semibold text-wf-navy-900 wf-tabular">
                    {codSharePct}%
                  </span>
                </div>
                <input
                  id="est-cod-slider"
                  type="range"
                  min={0}
                  max={80}
                  step={1}
                  value={codSharePct}
                  onChange={(e) => setCodSharePct(Number(e.target.value))}
                  className="wf-slider mt-2"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-wf-ink-muted wf-tabular">
                  <span>0% (Prepaid)</span>
                  <span>40%</span>
                  <span>80% (High COD)</span>
                </div>
              </div>

              {/* 5. Reconciliation Cadence */}
              <div className="border-t border-wf-border pt-5">
                <p className="text-sm font-semibold text-wf-navy-900">
                  5. Current Reconciliation Cadence
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {CADENCE_OPTIONS.map((opt) => {
                    const active = cadenceId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCadenceId(opt.id)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          active
                            ? 'border-wf-navy-900 bg-wf-navy-900 text-white'
                            : 'border-wf-border bg-white text-wf-ink-body hover:bg-wf-surface-slate'
                        }`}
                      >
                        <span className="block">{opt.label}</span>
                        <span
                          className={`mt-0.5 block font-mono text-[10px] wf-tabular ${
                            active ? 'text-wf-blue-brand' : 'text-wf-ink-muted'
                          }`}
                        >
                          {opt.multiplier.toFixed(2)}× exposure factor
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Output Panel */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="wf-card overflow-hidden border-wf-navy-900">
                <div className="bg-wf-navy-900 px-5 py-4 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Estimated Leakage Range (% of GMV)
                  </p>
                  <p
                    id="est-range-output"
                    className="mt-1 text-3xl font-semibold text-wf-blue-brand wf-tabular"
                  >
                    {estimate.rLowPct.toFixed(2)}%–{estimate.rHighPct.toFixed(2)}%
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-300 wf-tabular">
                    Midpoint: {estimate.rMidPct.toFixed(2)}% of ₹{gmvCr} Cr/mo
                  </p>
                </div>

                <div className="divide-y divide-wf-border bg-white">
                  <div className="flex items-center justify-between px-5 py-4">
                    <span className="text-xs font-medium text-wf-ink-muted">
                      Midpoint Monthly Leak
                    </span>
                    <span
                      id="est-monthly-output"
                      className="text-xl font-semibold text-wf-navy-900 wf-tabular"
                    >
                      {formatLakhs(estimate.monthlyMidLakhs)}/mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <span className="text-xs font-medium text-wf-ink-muted">
                      Annualized EBITDA at Risk
                    </span>
                    <span
                      id="est-annual-output"
                      className="text-xl font-semibold text-wf-emerald-text wf-tabular"
                    >
                      {formatCrores(estimate.annualizedCr)}/yr
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-[#FEF2F2] px-5 py-4">
                    <span className="text-xs font-semibold text-wf-crimson-text">
                      Urgent ≤15-Day Expiry Exposure
                    </span>
                    <span
                      id="est-urgent-output"
                      className="text-xl font-semibold text-wf-crimson-text wf-tabular"
                    >
                      {formatLakhs(estimate.urgent15dLakhs)}/mo
                    </span>
                  </div>
                </div>

                <div className="border-t border-wf-border bg-wf-surface-slate p-5">
                  <button
                    type="button"
                    onClick={attachEstimateAndScroll}
                    className="wf-btn-primary-light w-full text-sm"
                  >
                    <span>Attach Estimate to 24-Hr Pilot Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <AmberBanner title="Illustrative Planning Estimate Only">
                Actual recoverable cash varies by category return rates,
                packing/unboxing evidence (VMS/CCTV), and open claim windows.
                Run a free 24-hour Pilot Option A on your actual read-only CSVs
                to measure your exact rupee exposure.
              </AmberBanner>
            </div>
          </div>
        </div>
      </section>

      {/* BINDING CONTRACTUAL PROTECTIONS STRIP */}
      <section className="dark-surface bg-wf-navy-900 py-12 text-white">
        <div className="wf-container">
          <p className="text-xs font-semibold uppercase tracking-wider text-wf-emerald-darkmode">
            Binding MSA Protections
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="wf-card-dark p-5">
              <h3 className="text-base font-semibold text-white">
                60-Day Marketplace Clawback Shield
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                100% fee credit against the next invoice—or a direct bank refund
                within 10 business days—for any verified payout reversed within
                60 days.
              </p>
            </div>
            <div className="wf-card-dark p-5">
              <h3 className="text-base font-semibold text-white">
                24-Hr SLA Fee Credit (10%)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Any SLA-eligible batch delivered past 24 hours triggers an
                automatic 10% batch fee credit under the Master Services
                Agreement.
              </p>
            </div>
            <div className="wf-card-dark p-5">
              <h3 className="text-base font-semibold text-white">
                Zero Auto-Renewal &amp; 15–30 Day Exit
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Zero auto-renewal price hikes, zero pilot auto-conversion, and a
                mutual 15–30 day termination-for-convenience clause.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILOT REQUEST FORM */}
      <section
        id="pilot-request"
        className="scroll-mt-20 border-b border-wf-border bg-white py-14"
      >
        <div className="wf-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Pilot Desk Intake
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              Request Your 24-Hour Pilot
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-wf-ink-body">
              Submit four quick fields. We reply with our Annex B-1 Zero-PII
              column checklist and a dedicated intake email—zero passwords or
              APIs required.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={whatsapp.href}
                target={whatsapp.isConfigured ? '_blank' : undefined}
                rel={whatsapp.isConfigured ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 rounded-lg border border-wf-border bg-wf-surface-slate px-4 py-3 text-sm font-medium text-wf-navy-900 hover:bg-slate-100"
              >
                {whatsapp.isConfigured ? (
                  <MessageSquare
                    className="h-5 w-5 text-wf-emerald-recovery"
                    aria-hidden="true"
                  />
                ) : (
                  <Mail
                    className="h-5 w-5 text-wf-blue-text"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {whatsapp.isConfigured
                    ? `WhatsApp Pilot Desk (${whatsapp.label})`
                    : 'Email Pilot Desk'}
                </span>
              </a>

              <a
                href={
                  calendlyLive
                    ? SITE_CONFIG.calendlyUrl
                    : `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent('Schedule 15-Min Waterfalls Pilot Walkthrough')}`
                }
                target={calendlyLive ? '_blank' : undefined}
                rel={calendlyLive ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 rounded-lg border border-wf-border bg-wf-surface-slate px-4 py-3 text-sm font-medium text-wf-navy-900 hover:bg-slate-100"
              >
                <Calendar
                  className="h-5 w-5 text-wf-blue-text"
                  aria-hidden="true"
                />
                <span>
                  {calendlyLive
                    ? 'Book a 15-Min Walkthrough'
                    : 'Request a 15-Min Walkthrough'}
                </span>
              </a>
            </div>
          </div>

          <div className="wf-card p-6 lg:col-span-7">
            <form onSubmit={handlePilotSubmit} className="space-y-4">
              {attachedSummary && (
                <div className="flex items-start justify-between gap-2 rounded-lg border border-sky-200 bg-[#F0F9FF] px-3 py-2.5 text-xs text-wf-navy-900">
                  <div>
                    <strong className="font-semibold text-wf-blue-text">
                      Estimator Summary Attached (Illustrative):
                    </strong>{' '}
                    <span className="font-mono text-[11px]">
                      {attachedSummary}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAttachedSummary('')}
                    aria-label="Remove attached estimate"
                    className="rounded p-0.5 text-wf-ink-muted hover:text-wf-navy-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <input
                type="hidden"
                name="estimatorSummary"
                value={attachedSummary}
              />

              <div>
                <label
                  htmlFor="pilot-contact"
                  className="mb-1 block text-xs font-semibold text-wf-navy-900"
                >
                  1. Work Email or WhatsApp Number
                </label>
                <input
                  id="pilot-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="cfo@yourbrand.in or +91 9XXXXXXXXX"
                  className="w-full rounded-lg border border-wf-border px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="pilot-brand"
                  className="mb-1 block text-xs font-semibold text-wf-navy-900"
                >
                  2. Brand / Company Name
                </label>
                <input
                  id="pilot-brand"
                  type="text"
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g., Acme Apparel India"
                  className="w-full rounded-lg border border-wf-border px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pilot-gmv-band"
                    className="mb-1 block text-xs font-semibold text-wf-navy-900"
                  >
                    3. Monthly GMV Band
                  </label>
                  <select
                    id="pilot-gmv-band"
                    value={gmvBand}
                    onChange={(e) => setGmvBand(e.target.value)}
                    className="w-full rounded-lg border border-wf-border bg-white px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
                  >
                    <option value="<₹1 Cr">&lt;₹1 Cr</option>
                    <option value="₹1–₹5 Cr">₹1–₹5 Cr</option>
                    <option value="₹5–₹25 Cr">₹5–₹25 Cr</option>
                    <option value="₹25 Cr+">₹25 Cr+</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pilot-choice"
                    className="mb-1 block text-xs font-semibold text-wf-navy-900"
                  >
                    4. Pilot Choice
                  </label>
                  <select
                    id="pilot-choice"
                    value={pilotChoice}
                    onChange={(e) =>
                      setPilotChoice(e.target.value as PilotChoice)
                    }
                    className="w-full rounded-lg border border-wf-border bg-white px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
                  >
                    <option value="Option A: Free Summary">
                      Option A: Free Summary
                    </option>
                    <option value="Option B: Full Contingent">
                      Option B: Full Contingent
                    </option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="wf-btn-primary-light w-full text-sm disabled:opacity-60"
              >
                {submitting ? 'Preparing request…' : 'Request 24-Hour Pilot'}
              </button>

              {submitResult && (
                <div
                  role="status"
                  className={`rounded-lg border p-4 text-xs leading-relaxed ${
                    submitResult.mode === 'submitted'
                      ? 'border-emerald-200 bg-[#ECFDF5] text-wf-emerald-text'
                      : 'border-sky-200 bg-[#F0F9FF] text-wf-navy-900'
                  }`}
                >
                  <p className="font-medium">{submitResult.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={submitResult.mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-md bg-wf-navy-900 px-3 py-1.5 font-semibold text-white hover:bg-wf-navy-800"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send via Email Client</span>
                    </a>
                    {whatsapp.isConfigured && (
                      <a
                        href={whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-wf-border bg-white px-3 py-1.5 font-semibold text-wf-emerald-text hover:bg-wf-surface-slate"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp Desk</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <p className="text-[11px] text-wf-ink-muted">
                Zero passwords, OTPs, or consumer PII accepted through this
                form. Governed by our{' '}
                <Link
                  href="/legal/privacy-policy/"
                  className="font-medium text-wf-blue-text hover:underline"
                >
                  Privacy Policy &amp; DPDP Notice
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

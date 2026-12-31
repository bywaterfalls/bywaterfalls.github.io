'use client';

import { useState } from 'react';
import { Download, FileSpreadsheet, X } from 'lucide-react';
import { AmberBanner } from '@/components/AmberBanner';
import { formatInr } from '@/config/site-config';
import {
  SAMPLE_BUCKETS,
  SAMPLE_CSV_GUIDE_CONTENT,
  SAMPLE_EXCLUSIONS,
  SAMPLE_LEDGER_ROWS,
} from '@/data/home-data';

type TabKey = 'summary' | 'ledger' | 'exclusions';

export function SampleReportWidget() {
  const [activeTab, setActiveTab] = useState<TabKey>('summary');
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('CFO / Finance Head');
  const [downloaded, setDownloaded] = useState(false);

  const maxBucket = Math.max(...SAMPLE_BUCKETS.map((b) => b.amount));

  const triggerLocalDownload = (e: React.FormEvent) => {
    e.preventDefault();
    const blob = new Blob([SAMPLE_CSV_GUIDE_CONTENT], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'waterfalls-annex-b1-sample-csv-guide.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div>
      <AmberBanner title="ILLUSTRATIVE SAMPLE REPORT" className="mb-5">
        Models a representative ₹5.50 Cr/mo multi-channel Indian D2C brand — 2.08%
        claimable GMV leakage, 21-hr turnaround. Non-binding demonstration model
        only; actual recoveries vary by evidence quality and open claim windows.
      </AmberBanner>

      <div className="wf-card overflow-hidden">
        {/* Header bar */}
        <div className="flex flex-col justify-between gap-3 border-b border-wf-border bg-wf-surface-slate px-4 py-3 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2">
            <FileSpreadsheet
              className="h-4 w-4 text-wf-blue-text"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium text-wf-navy-900">
              BATCH-WF-DEMO-2026-12 · ₹5.50 Cr/mo Multi-Channel Profile
            </span>
          </div>
          <div
            role="tablist"
            aria-label="Sample 24-Hour Report Sections"
            className="flex flex-wrap gap-1"
          >
            {(
              [
                { key: 'summary', label: 'Executive Summary' },
                { key: 'ledger', label: 'Order-ID Claim Ledger' },
                { key: 'exclusions', label: 'Baseline Exclusions' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-wf-navy-900 text-white'
                      : 'text-wf-ink-muted hover:bg-white hover:text-wf-blue-text'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel Content */}
        <div className="p-4 sm:p-6">
          {activeTab === 'summary' && (
            <div role="tabpanel" aria-label="Executive Summary">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-wf-border bg-white p-4">
                  <p className="text-xs font-medium text-wf-ink-muted">
                    Claimable Leakage Identified
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold text-wf-navy-900 wf-tabular">
                    ₹11.42L
                  </p>
                  <p className="mt-1 text-xs text-wf-ink-muted wf-tabular">
                    Across 2,774 Order IDs / AWBs
                  </p>
                </div>

                <div className="rounded-lg border border-wf-border bg-white p-4">
                  <p className="text-xs font-medium text-wf-ink-muted">
                    Baseline Exclusions (Billed ₹0)
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold text-wf-ink-body wf-tabular">
                    ₹25.70L
                  </p>
                  <p className="mt-1 text-xs font-semibold text-wf-emerald-text">
                    Billed at ₹0 · Excluded Day-0
                  </p>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-4">
                  <p className="text-xs font-medium text-wf-emerald-text">
                    Net Realized Cash (Day-60)
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold text-wf-emerald-text wf-tabular">
                    ₹8,71,500
                  </p>
                  <p className="mt-1 text-xs text-wf-emerald-text wf-tabular">
                    After ₹18,500 Day-42 clawback credit
                  </p>
                </div>

                <div className="rounded-lg border border-wf-border bg-white p-4">
                  <p className="text-xs font-medium text-wf-ink-muted">
                    Audit Turnaround Time
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold text-wf-blue-text wf-tabular">
                    21 hrs
                  </p>
                  <p className="mt-1 text-xs text-wf-ink-muted">
                    Within 24-hr SLA (10% credit if missed)
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-wf-border bg-wf-surface-slate p-4 sm:p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-wf-navy-900">
                    4-Bucket Forensic Leakage Breakdown (₹11.42L Total)
                  </h3>
                  <span className="font-mono text-xs text-wf-ink-muted wf-tabular">
                    2,774 rows · 2.08% of ₹5.50 Cr GMV
                  </span>
                </div>
                <div className="space-y-4">
                  {SAMPLE_BUCKETS.map((bucket) => {
                    const widthPct = (bucket.amount / maxBucket) * 100;
                    return (
                      <div key={bucket.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                          <span className="font-medium text-wf-navy-900">
                            {bucket.label}
                          </span>
                          <span className="font-semibold text-wf-navy-900 wf-tabular">
                            {formatInr(bucket.amount)}{' '}
                            <span className="font-normal text-wf-ink-muted">
                              ({bucket.sharePct.toFixed(1)}% ·{' '}
                              {bucket.rows.toLocaleString('en-IN')} rows)
                            </span>
                          </span>
                        </div>
                        <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${widthPct}%`,
                              backgroundColor: bucket.color,
                            }}
                          />
                        </div>
                        <p className="mt-1 text-xs text-wf-ink-muted">
                          {bucket.note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ledger' && (
            <div role="tabpanel" aria-label="Order-ID Claim Ledger">
              <p className="mb-3 text-xs text-wf-ink-muted">
                Representative masked excerpt showing exact deterministic
                Order-ID / AWB / UTR mapping, one Day-42 Clawback Shield credit
                row, and one non-billable Found-Inventory exclusion row.
              </p>
              <div className="overflow-x-auto rounded-lg border border-wf-border">
                <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                  <thead className="bg-wf-surface-slate text-[11px] font-semibold uppercase tracking-wide text-wf-ink-muted">
                    <tr>
                      <th className="border-b border-wf-border px-3 py-2.5">
                        Order ID / AWB / PG Ref
                      </th>
                      <th className="border-b border-wf-border px-3 py-2.5">
                        Channel
                      </th>
                      <th className="border-b border-wf-border px-3 py-2.5">
                        Forensic Issue
                      </th>
                      <th className="border-b border-wf-border px-3 py-2.5">
                        Window
                      </th>
                      <th className="border-b border-wf-border px-3 py-2.5 text-right">
                        Amount (₹)
                      </th>
                      <th className="border-b border-wf-border px-3 py-2.5">
                        Day-60 Status
                      </th>
                      <th className="border-b border-wf-border px-3 py-2.5">
                        Fee Impact
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-wf-border">
                    {SAMPLE_LEDGER_ROWS.map((row) => {
                      const rowBg =
                        row.rowType === 'clawback'
                          ? 'bg-[#FEF2F2]'
                          : row.rowType === 'excluded'
                            ? 'bg-wf-surface-slate'
                            : 'bg-white';
                      const amtColor =
                        row.rowType === 'clawback'
                          ? 'text-wf-crimson-text'
                          : row.rowType === 'excluded'
                            ? 'text-wf-ink-muted'
                            : 'text-wf-emerald-text';
                      const badgeColor =
                        row.rowType === 'clawback'
                          ? 'bg-[#FEE2E2] text-wf-crimson-text'
                          : row.rowType === 'excluded'
                            ? 'bg-slate-200 text-wf-ink-body'
                            : 'bg-[#ECFDF5] text-wf-emerald-text';

                      return (
                        <tr key={row.refId} className={rowBg}>
                          <td className="px-3 py-3 font-mono text-[11px] font-medium text-wf-navy-900">
                            {row.refId}
                          </td>
                          <td className="px-3 py-3 font-medium text-wf-navy-900">
                            {row.channel}
                          </td>
                          <td className="px-3 py-3 text-wf-ink-body">
                            {row.category}
                          </td>
                          <td className="px-3 py-3 text-wf-ink-muted">
                            {row.evidenceWindow}
                          </td>
                          <td
                            className={`px-3 py-3 text-right font-mono font-semibold wf-tabular ${amtColor}`}
                          >
                            {formatInr(row.claimValue)}
                          </td>
                          <td className="px-3 py-3 text-wf-ink-body">
                            {row.day60Status}
                          </td>
                          <td className="px-3 py-3">
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeColor}`}
                            >
                              {row.feeImpact}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'exclusions' && (
            <div role="tabpanel" aria-label="Baseline Exclusions">
              <p className="mb-3 text-xs text-wf-ink-muted">
                Every engagement freezes a Day-0 baseline CSV so routine
                payouts, auto-reimbursements, prior-filed tickets, and restocked
                units are strictly excluded from Waterfalls fees.
              </p>
              <div className="overflow-x-auto rounded-lg border border-wf-border">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                  <thead className="bg-wf-surface-slate text-[11px] font-semibold uppercase tracking-wide text-wf-ink-muted">
                    <tr>
                      <th className="border-b border-wf-border px-4 py-2.5">
                        Exclusion Category
                      </th>
                      <th className="border-b border-wf-border px-4 py-2.5">
                        Volume
                      </th>
                      <th className="border-b border-wf-border px-4 py-2.5">
                        Why Excluded at Day-0 / Day-30
                      </th>
                      <th className="border-b border-wf-border px-4 py-2.5 text-right">
                        Value (₹)
                      </th>
                      <th className="border-b border-wf-border px-4 py-2.5 text-right">
                        Waterfalls Fee
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-wf-border bg-white">
                    {SAMPLE_EXCLUSIONS.map((ex) => (
                      <tr key={ex.category}>
                        <td className="px-4 py-3 font-medium text-wf-navy-900">
                          {ex.category}
                        </td>
                        <td className="px-4 py-3 text-wf-ink-muted wf-tabular">
                          {ex.count}
                        </td>
                        <td className="px-4 py-3 text-wf-ink-body">
                          {ex.reason}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-wf-navy-900 wf-tabular">
                          {formatInr(ex.amount)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="inline-flex rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-wf-emerald-text wf-tabular">
                            {ex.fee}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-wf-surface-slate font-semibold text-wf-navy-900">
                      <td colSpan={3} className="px-4 py-3">
                        Total Baseline Exclusions
                      </td>
                      <td className="px-4 py-3 text-right wf-tabular">
                        ₹25,70,000
                      </td>
                      <td className="px-4 py-3 text-right text-wf-emerald-text wf-tabular">
                        ₹0
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Secondary Download CTA */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-wf-border bg-wf-surface-slate px-4 py-3.5 sm:px-6">
        <p className="text-xs text-wf-ink-body sm:text-sm">
          Want your ops team to inspect our exact retained CSV column headers
          before a call?
        </p>
        <button
          type="button"
          onClick={() => {
            setDownloaded(false);
            setModalOpen(true);
          }}
          className="wf-btn-secondary-light text-xs sm:text-sm"
        >
          <Download className="h-4 w-4 text-wf-blue-text" aria-hidden="true" />
          <span>Download Sample CSV Schema &amp; Annex B-1 Guide</span>
        </button>
      </div>

      {/* Clean 2-field local download modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-wf-navy-900/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sample-csv-modal-title"
        >
          <div className="w-full max-w-md rounded-lg border border-wf-border bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="sample-csv-modal-title"
                  className="text-lg font-semibold text-wf-navy-900"
                >
                  Annex B-1 Sample CSV Guide
                </h3>
                <p className="mt-1 text-xs text-wf-ink-muted">
                  Generates a clean local download immediately in your browser
                  (no external upload or newsletter enrollment).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-wf-ink-muted hover:bg-wf-surface-slate hover:text-wf-navy-900"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {downloaded ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-4 text-sm text-wf-emerald-text">
                  <strong>Downloaded:</strong>{' '}
                  <span className="font-mono text-xs">
                    waterfalls-annex-b1-sample-csv-guide.txt
                  </span>
                  <p className="mt-1 text-xs">
                    Includes synthetic retained headers, mandatory PII columns
                    to strip, and the Day-0 to Day-60 tie-out checklist.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="wf-btn-primary-light w-full text-sm"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={triggerLocalDownload} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="guide-work-email"
                    className="mb-1 block text-xs font-semibold text-wf-navy-900"
                  >
                    Work Email
                  </label>
                  <input
                    id="guide-work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="finance@yourbrand.in"
                    className="w-full rounded-lg border border-wf-border px-3 py-2 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="guide-role"
                    className="mb-1 block text-xs font-semibold text-wf-navy-900"
                  >
                    Role
                  </label>
                  <select
                    id="guide-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-lg border border-wf-border bg-white px-3 py-2 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
                  >
                    <option>CFO / Finance Head</option>
                    <option>Founder / Operator</option>
                    <option>Marketplace / E-Com Ops Lead</option>
                    <option>Fractional CFO / CA / Agency Partner</option>
                    <option>IT / Security Reviewer</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="wf-btn-primary-light w-full text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Generate &amp; Download Guide</span>
                </button>
                <p className="text-[11px] text-wf-ink-muted">
                  Generated 100% locally in your browser; zero bytes are
                  transmitted to any server.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  FileText,
  Mail,
  MessageSquare,
  X,
} from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { SITE_CONFIG, getWhatsAppHref } from '@/config/site-config';
import { submitInquiry, type FormSubmitResult } from '@/lib/form-submit';

const DEAL_REG_TEMPLATE = `To: ${SITE_CONFIG.partnersEmail}
Subject: Partner Deal Registration — [Client Brand Name] | Track [A / B]
Body: Partner: [Your Name / Firm] | Client: [Brand Legal Name, Est. Monthly GMV] | Track: [A: 20% Rev Share / B: ICAI-Safe 20% Client Fee Credit]`;

export function PartnersWorkspace() {
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const [partnerName, setPartnerName] = useState('');
  const [partnerContact, setPartnerContact] = useState('');
  const [clientBrand, setClientBrand] = useState('');
  const [track, setTrack] = useState<'Track A: 20% Cash Revenue Share' | 'Track B: ICAI-Safe 20% Client Fee Credit'>(
    'Track A: 20% Cash Revenue Share'
  );
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmitResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const subject = `Partner Deal Registration — ${clientBrand} (${track})`;
    const bodyText = [
      `Partner Name / Firm: ${partnerName}`,
      `Partner Email / WhatsApp: ${partnerContact}`,
      `Client Brand Name: ${clientBrand}`,
      `Selected Track: ${track}`,
      '',
      'Please confirm 48-hour deal-registration receipt and 120-day lock-in window.',
    ].join('\n');

    const res = await submitInquiry({
      recipientEmail: SITE_CONFIG.partnersEmail,
      subject,
      fields: {
        partnerName,
        partnerContact,
        clientBrand,
        track,
      },
      bodyText,
    });
    setResult(res);
    setSubmitting(false);
  };

  const whatsapp = getWhatsAppHref(
    `Hi Waterfalls Partner Desk — Submitting deal registration for ${clientBrand || '[Client Brand]'} under ${track}.`
  );

  return (
    <>
      {/* Schedule A Trigger */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-wf-border bg-wf-surface-slate px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-sm font-semibold text-wf-navy-900">
            Want to inspect exact partner terms before registering a deal?
          </h3>
          <p className="mt-0.5 text-xs text-wf-ink-muted">
            Preview the ungated 1-page Schedule A Commercial Summary (TDS, GST
            credit clause, 120-day lock-in, non-encroachment).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setScheduleOpen(true)}
          className="wf-btn-secondary-light shrink-0 text-xs sm:text-sm"
        >
          <FileText className="h-4 w-4 text-wf-blue-text" aria-hidden="true" />
          <span>Preview 1-Page Schedule A</span>
        </button>
      </div>

      {/* Deal Registration Form + 3-Line Template */}
      <section
        id="deal-reg"
        className="scroll-mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        <div className="space-y-5 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-wf-blue-text">
              Zero-Portal Registration
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-wf-navy-900">
              Register an Introduction in 60 Seconds
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-wf-ink-body">
              No partner login dashboards or CRM hoops. Submit the 4-field form
              or copy the 3-line email template below and send it to{' '}
              <a
                href={`mailto:${SITE_CONFIG.partnersEmail}`}
                className="font-semibold text-wf-blue-text hover:underline"
              >
                {SITE_CONFIG.partnersEmail}
              </a>
              .
            </p>
          </div>

          <div className="wf-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-wf-border bg-wf-surface-slate px-4 py-2.5">
              <span className="text-xs font-semibold text-wf-navy-900">
                3-Line Deal-Registration Email Template
              </span>
              <CopyButton
                text={DEAL_REG_TEMPLATE}
                label="Copy Template"
                copiedLabel="Copied!"
                className="px-2.5 py-1 text-xs"
              />
            </div>
            <pre className="whitespace-pre-wrap break-words bg-wf-navy-900 p-4 font-mono text-[11px] leading-relaxed text-slate-200">
              {DEAL_REG_TEMPLATE}
            </pre>
          </div>
        </div>

        <div className="wf-card p-6 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="partner-name"
                className="mb-1 block text-xs font-semibold text-wf-navy-900"
              >
                1. Your Name / Advisory Firm
              </label>
              <input
                id="partner-name"
                type="text"
                required
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder="e.g., Priya Nair · Fractional CFO Practice"
                className="w-full rounded-lg border border-wf-border px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="partner-contact"
                className="mb-1 block text-xs font-semibold text-wf-navy-900"
              >
                2. Work Email or WhatsApp Number
              </label>
              <input
                id="partner-contact"
                type="text"
                required
                value={partnerContact}
                onChange={(e) => setPartnerContact(e.target.value)}
                placeholder="partner@firm.in or +91 9XXXXXXXXX"
                className="w-full rounded-lg border border-wf-border px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="partner-client"
                className="mb-1 block text-xs font-semibold text-wf-navy-900"
              >
                3. Client Brand / Company Name
              </label>
              <input
                id="partner-client"
                type="text"
                required
                value={clientBrand}
                onChange={(e) => setClientBrand(e.target.value)}
                placeholder="e.g., Kora Living D2C"
                className="w-full rounded-lg border border-wf-border px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="partner-track"
                className="mb-1 block text-xs font-semibold text-wf-navy-900"
              >
                4. Preferred Commercial Track
              </label>
              <select
                id="partner-track"
                value={track}
                onChange={(e) =>
                  setTrack(
                    e.target.value as
                      | 'Track A: 20% Cash Revenue Share'
                      | 'Track B: ICAI-Safe 20% Client Fee Credit'
                  )
                }
                className="w-full rounded-lg border border-wf-border bg-white px-3 py-2.5 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
              >
                <option value="Track A: 20% Cash Revenue Share">
                  Track A: 20% Cash Revenue Share (24-month tail)
                </option>
                <option value="Track B: ICAI-Safe 20% Client Fee Credit">
                  Track B: ICAI-Safe 20% Client Fee Credit (₹0 paid to CA)
                </option>
              </select>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="wf-btn-primary-light w-full text-sm disabled:opacity-60"
            >
              {submitting ? 'Preparing registration…' : 'Submit Deal Registration'}
            </button>

            {result && (
              <div
                role="status"
                className={`rounded-lg border p-4 text-xs leading-relaxed ${
                  result.mode === 'submitted'
                    ? 'border-emerald-200 bg-[#ECFDF5] text-wf-emerald-text'
                    : 'border-sky-200 bg-[#F0F9FF] text-wf-navy-900'
                }`}
              >
                <p className="font-medium">{result.message}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={result.mailtoHref}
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
              Practicing Chartered Accountants must select Track B (Client Fee
              Credit, ₹0 paid to CA). See{' '}
              <Link
                href="/legal/disclaimer/"
                className="font-medium text-wf-blue-text hover:underline"
              >
                Non-Advisory Disclaimer
              </Link>
              .
            </p>
          </form>
        </div>
      </section>

      {/* Schedule A Modal */}
      {scheduleOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-wf-navy-900/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="schedule-a-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-wf-border bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-wf-border pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-wf-blue-text">
                  Ungated Preview · Non-Binding Summary
                </p>
                <h3
                  id="schedule-a-modal-title"
                  className="mt-1 text-xl font-semibold text-wf-navy-900"
                >
                  Schedule A — Partner Commercial Summary
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setScheduleOpen(false)}
                className="rounded-md p-1 text-wf-ink-muted hover:bg-wf-surface-slate hover:text-wf-navy-900"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs leading-relaxed text-wf-ink-body sm:text-sm">
              <div className="rounded-lg border border-wf-border bg-wf-surface-slate p-4">
                <h4 className="font-semibold text-wf-navy-900">
                  Track A — Cash Revenue Share (Non-CA Commercial Partners)
                </h4>
                <ul className="mt-2 space-y-1.5">
                  <li>• 20% of net collected Waterfalls service fees for a 24-month tail from first live paid batch.</li>
                  <li>• Paid monthly via NEFT/IMPS with Bank UTR proof and reconciled client statement.</li>
                  <li>• Withholding tax: Income-tax Act 2025 Sec 393(1) Sl. 1(ii) — 2% TDS where applicable above ₹20,000 threshold (verify with partner tax advisor).</li>
                  <li>• Adjusted proportionally for any client Clawback Shield credits/refunds.</li>
                </ul>
              </div>

              <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-4">
                <h4 className="font-semibold text-wf-emerald-text">
                  Track B — ICAI-Safe Upfront Client Fee Credit (Practicing CAs)
                </h4>
                <ul className="mt-2 space-y-1.5">
                  <li>• 20% upfront invoice discount credited directly to the client u/s 15(3)(a) CGST Act.</li>
                  <li>• ₹0 cash, commission, referral fee, or benefit paid to the Chartered Accountant or CA firm.</li>
                  <li>• Structured to respect ICAI Code of Ethics First Schedule, Part I, Clauses 2 &amp; 3.</li>
                </ul>
              </div>

              <ul className="space-y-1.5 border-t border-wf-border pt-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                  <span><strong>Lock-in:</strong> 48-hr written email confirmation; 120-day deal lock-in + 60-day active pilot extension.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                  <span><strong>Non-encroachment:</strong> Waterfalls never sells bookkeeping, statutory audit, GST filing, CFO retainer, or performance marketing services.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery" aria-hidden="true" />
                  <span><strong>Operator &amp; Jurisdiction:</strong> Madhav Pani, Sole Proprietor, trading as &ldquo;Waterfalls&rdquo; (Bhubaneswar, Odisha, India). Exclusive jurisdiction: Bhubaneswar, Odisha.</span>
                </li>
              </ul>
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-wf-border pt-4">
              <button
                type="button"
                onClick={() => setScheduleOpen(false)}
                className="wf-btn-primary-light px-5 py-2 text-sm"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

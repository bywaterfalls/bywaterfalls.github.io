import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calendar,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import {
  SITE_CONFIG,
  getWhatsAppHref,
  hasConfiguredCalendly,
} from '@/config/site-config';
import {
  buildJsonLdGraph,
  createPageMetadata,
  getBreadcrumbNode,
} from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Contact & Pilot Desk',
  description:
    'Reach Waterfalls directly for 24-hour pilot onboarding, partner deal registration, security packets, or DPDP grievance queries. Bhubaneswar, Odisha.',
  path: '/contact/',
});

const jsonLd = buildJsonLdGraph([
  getBreadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Contact & Pilot Desk', path: '/contact/' },
  ]),
]);

export default function ContactPage() {
  const whatsapp = getWhatsAppHref(
    'Hi Waterfalls Pilot Desk — I have an inquiry about a 24-hour read-only CSV audit or vendor KYC packet.'
  );
  const calendlyLive = hasConfiguredCalendly();

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="dark-surface bg-wf-navy-900 py-14 text-white lg:py-16">
        <div className="wf-container">
          <p className="inline-flex items-center rounded-full border border-sky-400/35 bg-wf-navy-800 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-wf-blue-brand">
            DIRECT DESK · BHUBANESWAR, ODISHA, INDIA
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Contact &amp; Pilot Desk
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Direct email desks, 1:1 WhatsApp escalation, and transparent Sole
            Proprietorship vendor profile details for finance, legal, and
            procurement teams.
          </p>
        </div>
      </section>

      <section className="border-b border-wf-border bg-wf-surface-slate py-14">
        <div className="wf-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Email Desks + WhatsApp + Calendly */}
          <div className="space-y-6 lg:col-span-7">
            <div className="wf-card p-6">
              <h2 className="text-lg font-semibold text-wf-navy-900">
                Direct Email Desks
              </h2>
              <p className="mt-1 text-xs text-wf-ink-muted">
                All desks route directly to the operating founder desk until
                custom-domain role aliases are provisioned.
              </p>

              <div className="mt-4 divide-y divide-wf-border text-sm">
                {[
                  {
                    role: 'Pilot & General Inquiries',
                    aliasNote: 'hello@yourdomain.com (planned)',
                    email: SITE_CONFIG.contactEmail,
                  },
                  {
                    role: 'Partner Deal Registration (Track A / Track B)',
                    aliasNote: 'partners@yourdomain.com (planned)',
                    email: SITE_CONFIG.partnersEmail,
                  },
                  {
                    role: 'Security, Annex B-1 & Breach Notice Desk',
                    aliasNote: 'security@yourdomain.com (planned)',
                    email: SITE_CONFIG.securityEmail,
                  },
                  {
                    role: 'Privacy & DPDP Grievance Officer',
                    aliasNote: 'privacy@yourdomain.com (planned)',
                    email: SITE_CONFIG.privacyEmail,
                  },
                ].map((desk) => (
                  <div
                    key={desk.role}
                    className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-wf-navy-900">
                        {desk.role}
                      </p>
                      <p className="text-[11px] text-wf-ink-muted">
                        Future alias: {desk.aliasNote}
                      </p>
                    </div>
                    <a
                      href={`mailto:${desk.email}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-wf-blue-text hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{desk.email}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="wf-card flex flex-col justify-between p-5">
                <div>
                  <MessageSquare
                    className="h-5 w-5 text-wf-emerald-recovery"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-base font-semibold text-wf-navy-900">
                    {whatsapp.isConfigured
                      ? '1:1 WhatsApp Desk'
                      : 'Direct Pilot Desk'}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-wf-ink-body">
                    Fastest route for active 3–7 day expiry batches and
                    pilot-onboarding questions.
                  </p>
                </div>
                <a
                  href={whatsapp.href}
                  target={whatsapp.isConfigured ? '_blank' : undefined}
                  rel={whatsapp.isConfigured ? 'noopener noreferrer' : undefined}
                  className="wf-btn-secondary-light mt-4 w-full text-xs font-semibold text-wf-emerald-text"
                >
                  {whatsapp.isConfigured
                    ? 'Open WhatsApp Desk'
                    : 'Email Pilot Desk'}
                </a>
              </div>

              <div className="wf-card flex flex-col justify-between p-5">
                <div>
                  <Calendar
                    className="h-5 w-5 text-wf-blue-text"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-base font-semibold text-wf-navy-900">
                    Schedule 15-Min Walkthrough
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-wf-ink-body">
                    Walk through Annex B-1 column stripping, Day-0 exclusions,
                    and your channel mix.
                  </p>
                </div>
                <a
                  href={
                    calendlyLive
                      ? SITE_CONFIG.calendlyUrl
                      : `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent('Schedule 15-Min Walkthrough — Waterfalls')}`
                  }
                  target={calendlyLive ? '_blank' : undefined}
                  rel={calendlyLive ? 'noopener noreferrer' : undefined}
                  className="wf-btn-primary-light mt-4 w-full text-xs"
                >
                  {calendlyLive ? 'Book via Calendly' : 'Request Slot by Email'}
                </a>
              </div>
            </div>
          </div>

          {/* Institutional Sole Proprietorship Vendor Profile Card */}
          <div className="space-y-4 lg:col-span-5">
            <div className="wf-card overflow-hidden border-wf-navy-900">
              <div className="flex items-center gap-2.5 bg-wf-navy-900 px-5 py-3.5 text-white">
                <Building2 className="h-4 w-4 text-wf-blue-brand" aria-hidden="true" />
                <h2 className="text-sm font-semibold">
                  Institutional Vendor Profile
                </h2>
              </div>
              <dl className="divide-y divide-wf-border px-5 text-xs sm:text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-wf-ink-muted">Legal Name</dt>
                  <dd className="text-right font-semibold text-wf-navy-900">
                    Madhav Pani
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-wf-ink-muted">Trade Name</dt>
                  <dd className="text-right font-semibold text-wf-navy-900">
                    Waterfalls
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-wf-ink-muted">Entity Type</dt>
                  <dd className="text-right font-semibold text-wf-navy-900">
                    Sole Proprietorship
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-wf-ink-muted">Registered City</dt>
                  <dd className="text-right font-medium text-wf-navy-900">
                    {SITE_CONFIG.location}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-wf-ink-muted">Commercial Scope</dt>
                  <dd className="text-right text-wf-ink-body">
                    Non-advisory CSV reconciliation
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-wf-ink-muted">Vendor KYC Packet</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-wf-ink-body">
                    PAN, Udyam/GST applicability declaration, cancelled cheque
                    (NEFT/IMPS), signed MSA, and Annex B-1/B-2 templates are
                    shared directly with procurement upon pilot or onboarding
                    request (never published openly on the web).
                  </dd>
                </div>
              </dl>
            </div>

            <div className="wf-card flex items-start gap-3 p-4 text-xs text-wf-ink-body">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-wf-emerald-recovery"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-wf-navy-900">
                  Ready for a 24-hour pilot?
                </p>
                <p className="mt-0.5">
                  Go straight to the 4-field intake form and optional GMV
                  estimator.
                </p>
                <Link
                  href="/pricing/#pilot-request"
                  className="mt-2 inline-flex items-center gap-1 font-semibold text-wf-blue-text hover:underline"
                >
                  <span>Open Pilot Request Form</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

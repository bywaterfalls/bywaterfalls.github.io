import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site-config';

export const metadata: Metadata = {
  title: 'Redirecting to Channels & Deadlines',
  description:
    'This URL has moved permanently to the Waterfalls Channels & Claim Deadlines Hub.',
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/channels/`,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function DeadlinesRedirectPage() {
  const target = `${SITE_CONFIG.basePath}/channels/`;
  const canonical = `${SITE_CONFIG.siteUrl}/channels/`;

  return (
    <section className="bg-wf-surface-slate py-20">
      <meta httpEquiv="refresh" content={`0; url=${canonical}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(target)});`,
        }}
      />
      <div className="wf-container max-w-xl">
        <div className="wf-card p-8 text-center">
          <h1 className="text-xl font-semibold text-wf-navy-900">
            Redirecting to Channels &amp; Claim Deadlines…
          </h1>
          <p className="mt-2 text-sm text-wf-ink-body">
            The deadlines reference now lives at{' '}
            <code className="font-mono text-xs text-wf-navy-900">/channels/</code>.
          </p>
          <div className="mt-5">
            <Link href="/channels/" className="wf-btn-primary-light text-sm">
              Go to Channels &amp; Deadlines
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

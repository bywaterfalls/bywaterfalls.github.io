'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Menu, MessageSquare, X } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { NAV_ITEMS, getWhatsAppHref } from '@/config/site-config';

function normalizeRoute(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, '');
  return trimmed || '/';
}

export function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname() || '/';
  const whatsapp = getWhatsAppHref(
    'Hi Waterfalls Pilot Desk — I would like to discuss a read-only Zero-PII CSV 24-hour pilot.'
  );

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    const current = normalizeRoute(pathname);
    const target = normalizeRoute(href);
    if (target === '/') return current === '/';
    return current === target || current.startsWith(`${target}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-wf-border bg-white/95 backdrop-blur-sm no-print">
      <div className="wf-container flex h-14 items-center justify-between gap-3 md:h-16">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md py-1"
          aria-label="Waterfalls Home"
          aria-current={isActive('/') ? 'page' : undefined}
        >
          <BrandMark />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  active
                    ? 'text-wf-blue-text'
                    : 'text-wf-ink-body hover:text-wf-blue-text'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/pricing/#pilot-request"
            className="hidden whitespace-nowrap rounded-lg bg-wf-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-wf-navy-800 sm:inline-flex"
          >
            Start 24-Hr Pilot
          </Link>
          <Link
            href="/pricing/#pilot-request"
            className="inline-flex whitespace-nowrap rounded-md bg-wf-navy-900 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-wf-navy-800 sm:hidden"
          >
            24-Hr Pilot
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-wf-border text-wf-navy-900 transition-colors hover:bg-wf-surface-slate lg:hidden"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-wf-border bg-white lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="wf-container flex flex-col gap-1 py-4"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? 'bg-wf-surface-slate text-wf-blue-text'
                      : 'text-wf-ink-body hover:bg-wf-surface-slate hover:text-wf-navy-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact/"
              onClick={() => setDrawerOpen(false)}
              aria-current={isActive('/contact/') ? 'page' : undefined}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                isActive('/contact/')
                  ? 'bg-wf-surface-slate text-wf-blue-text'
                  : 'text-wf-ink-body hover:bg-wf-surface-slate hover:text-wf-navy-900'
              }`}
            >
              Contact &amp; Pilot Desk
            </Link>
            <div className="mt-3 flex flex-col gap-2 border-t border-wf-border pt-3">
              <Link
                href="/pricing/#pilot-request"
                onClick={() => setDrawerOpen(false)}
                className="wf-btn-primary-light w-full text-sm"
              >
                Start 24-Hr Pilot
              </Link>
              <a
                href={whatsapp.href}
                target={whatsapp.isConfigured ? '_blank' : undefined}
                rel={whatsapp.isConfigured ? 'noopener noreferrer' : undefined}
                onClick={() => setDrawerOpen(false)}
                className="wf-btn-secondary-light w-full text-sm text-wf-emerald-text"
              >
                {whatsapp.isConfigured ? (
                  <>
                    <MessageSquare
                      className="h-4 w-4 text-wf-emerald-recovery"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Pilot Desk</span>
                  </>
                ) : (
                  <>
                    <Mail
                      className="h-4 w-4 text-wf-blue-text"
                      aria-hidden="true"
                    />
                    <span>Email Pilot Desk</span>
                  </>
                )}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

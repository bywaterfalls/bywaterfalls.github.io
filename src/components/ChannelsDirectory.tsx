'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  CHANNEL_FILTER_TABS,
  CHANNEL_ROWS,
  type ChannelCategoryKey,
  type ChannelRow,
} from '@/data/channels-data';

function urgencyBadgeClass(urgency: ChannelRow['urgency']) {
  if (urgency === 'urgent') {
    return 'bg-[#FEF2F2] text-wf-crimson-text border border-red-200';
  }
  if (urgency === 'mid') {
    return 'bg-[#F0F9FF] text-wf-blue-text border border-sky-200';
  }
  if (urgency === 'extended') {
    return 'bg-[#ECFDF5] text-wf-emerald-text border border-emerald-200';
  }
  return 'bg-wf-surface-slate text-wf-navy-900 border border-wf-border';
}

export function ChannelsDirectory() {
  const [activeCategory, setActiveCategory] =
    useState<ChannelCategoryKey>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHANNEL_ROWS.filter((row) => {
      const catMatch =
        activeCategory === 'all' || row.categories.includes(activeCategory);
      if (!catMatch) return false;
      if (!q) return true;
      return (
        row.platformDisplay.toLowerCase().includes(q) ||
        row.categoryBadge.toLowerCase().includes(q) ||
        row.headlineWindow.toLowerCase().includes(q) ||
        row.nuances.toLowerCase().includes(q) ||
        row.csvPrimitives.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter platforms by category"
          className="flex flex-wrap gap-2"
        >
          {CHANNEL_FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-wf-navy-900 text-white'
                    : 'border border-wf-border bg-white text-wf-blue-text hover:bg-wf-surface-slate'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-wf-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search platform, rule, or window..."
            aria-label="Search platforms, rules, or claim windows"
            className="w-full rounded-lg border border-wf-border bg-white py-2 pl-9 pr-3 text-sm text-wf-navy-900 focus:border-wf-blue-text focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-wf-border bg-white">
        <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
          <thead className="bg-wf-navy-900 text-xs uppercase tracking-wide text-slate-200">
            <tr>
              <th className="px-4 py-3.5">Platform(s)</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Claim / Dispute Window</th>
              <th className="px-4 py-3.5">Operational Nuances (Dec 2026)</th>
              <th className="px-4 py-3.5">CSV Match Keys</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-wf-border">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-wf-ink-muted"
                >
                  No platforms matched &ldquo;{query}&rdquo;. Clear the search
                  to view all 12 rows / 17 platforms.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.id} className="hover:bg-wf-surface-slate/60">
                  <td className="px-4 py-4 font-semibold text-wf-navy-900">
                    {row.platformDisplay}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex whitespace-nowrap rounded-md bg-wf-surface-slate px-2 py-0.5 text-[11px] font-medium text-wf-ink-body ring-1 ring-wf-border">
                      {row.categoryBadge}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold wf-tabular ${urgencyBadgeClass(
                        row.urgency
                      )}`}
                    >
                      {row.headlineWindow}
                    </span>
                  </td>
                  <td className="px-4 py-4 leading-relaxed text-wf-ink-body">
                    {row.nuances}
                  </td>
                  <td className="px-4 py-4 font-mono text-[11px] text-wf-navy-900">
                    {row.csvPrimitives}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-wf-ink-muted">
        Showing {filtered.length} of {CHANNEL_ROWS.length} deadline rows (17
        unique Indian commerce, Quick Commerce, D2C, 3PL, and payment-gateway
        platforms). Amazon.in appears in two dedicated rows (SAFE-T and FBA)
        because rules differ sharply.
      </p>
    </div>
  );
}

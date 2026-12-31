'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CFO_FAQS } from '@/data/home-data';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-wf-border overflow-hidden rounded-lg border border-wf-border bg-white">
      {CFO_FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `cfo-faq-panel-${idx}`;
        const triggerId = `cfo-faq-trigger-${idx}`;

        return (
          <div key={item.q}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-wf-navy-900 transition-colors hover:bg-wf-surface-slate sm:text-base"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-wf-blue-text transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="border-t border-wf-border bg-wf-surface-slate/60 px-5 py-4 text-sm leading-relaxed text-wf-ink-body"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

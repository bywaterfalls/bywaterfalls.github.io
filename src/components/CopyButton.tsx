'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className = '',
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-lg border border-wf-border bg-white px-3.5 py-2 text-sm font-medium text-wf-navy-900 transition-colors hover:bg-wf-surface-slate ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-wf-emerald-recovery" aria-hidden="true" />
          <span className="text-wf-emerald-text">{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-wf-blue-text" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

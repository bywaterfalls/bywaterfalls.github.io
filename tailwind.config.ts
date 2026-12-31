import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/config/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        wf: {
          'navy-900': 'var(--wf-navy-900)',
          'navy-800': 'var(--wf-navy-800)',
          'blue-brand': 'var(--wf-blue-brand)',
          'blue-text': 'var(--wf-blue-text)',
          'crimson-alert': 'var(--wf-crimson-alert)',
          'crimson-text': 'var(--wf-crimson-text)',
          'emerald-recovery': 'var(--wf-emerald-recovery)',
          'emerald-text': 'var(--wf-emerald-text)',
          'emerald-darkmode': 'var(--wf-emerald-darkmode)',
          'amber-bg': 'var(--wf-amber-bg)',
          'amber-text': 'var(--wf-amber-text)',
          'surface-white': 'var(--wf-surface-white)',
          'surface-slate': 'var(--wf-surface-slate)',
          'ink-body': 'var(--wf-ink-body)',
          'ink-muted': 'var(--wf-ink-muted)',
          border: 'var(--wf-border)',
        },
      },
      fontFamily: {
        sans: [
          'IBM Plex Sans',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'IBM Plex Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      borderRadius: {
        card: '8px',
      },
      maxWidth: {
        container: '1240px',
      },
    },
  },
  plugins: [],
};

export default config;

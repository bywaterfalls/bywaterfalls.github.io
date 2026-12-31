'use client';

import { useState } from 'react';
import { EXPIRY_CLIFF_BARS, type ExpiryCliffBar } from '@/data/home-data';

export function ExpiryCliffChart() {
  const [activeId, setActiveId] = useState<string>(EXPIRY_CLIFF_BARS[0].id);
  const activeBar: ExpiryCliffBar =
    EXPIRY_CLIFF_BARS.find((b) => b.id === activeId) ?? EXPIRY_CLIFF_BARS[0];

  const chartLeft = 104;
  const chartRight = 472;
  const maxDays = 60;
  const barAreaWidth = chartRight - chartLeft;
  const rowHeight = 25;
  const startY = 34;
  const day30X = chartLeft + (30 / maxDays) * barAreaWidth;

  const barColor = (cat: ExpiryCliffBar['category']) => {
    if (cat === 'urgent') return '#DC2626';
    if (cat === 'mid') return '#38BDF8';
    return '#34D399';
  };

  return (
    <div className="rounded-lg border border-slate-700/80 bg-wf-navy-800 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
            Claim-Window Expiry Cliff (India)
          </p>
          <h2 className="mt-0.5 text-sm font-semibold text-white sm:text-base">
            11 Platform Deadlines vs. Monthly Book Close (Day 30)
          </h2>
        </div>
        <span className="inline-flex items-center rounded-full bg-wf-crimson-alert px-2.5 py-1 text-[11px] font-semibold text-white wf-tabular">
          9 of 11 expire by Day 30
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 510 342"
          className="h-auto w-full min-w-[300px]"
          role="img"
          aria-label="Horizontal bar chart comparing 11 Indian marketplace, 3PL, and Quick Commerce claim deadlines from 3 days to 60 days against a typical Day 30 monthly book close"
        >
          <defs>
            <pattern
              id="wf-wait-stripe"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill="#0B1F3A" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke="#38BDF8"
                strokeWidth="2.5"
              />
            </pattern>
          </defs>

          {/* Vertical Gridlines */}
          {[0, 7, 15, 30, 45, 60].map((d) => {
            const x = chartLeft + (d / maxDays) * barAreaWidth;
            const isClose = d === 30;
            return (
              <g key={d}>
                <line
                  x1={x}
                  y1={24}
                  x2={x}
                  y2={startY + EXPIRY_CLIFF_BARS.length * rowHeight + 4}
                  stroke={isClose ? '#F87171' : 'rgba(148,163,184,0.2)'}
                  strokeWidth={isClose ? 1.75 : 1}
                  strokeDasharray={isClose ? '4 3' : undefined}
                />
                <text
                  x={x}
                  y={startY + EXPIRY_CLIFF_BARS.length * rowHeight + 19}
                  textAnchor="middle"
                  fill={isClose ? '#FCA5A5' : '#94A3B8'}
                  fontSize="10"
                  fontWeight={isClose ? 600 : 400}
                >
                  {d}d
                </text>
              </g>
            );
          })}

          {/* Day 30 label at top */}
          <text
            x={day30X}
            y={14}
            textAnchor="middle"
            fill="#FCA5A5"
            fontSize="10"
            fontWeight="600"
          >
            Typical Monthly Book Close (Day 30)
          </text>

          {/* Bars */}
          {EXPIRY_CLIFF_BARS.map((bar, idx) => {
            const y = startY + idx * rowHeight;
            const w = Math.max(8, (bar.days / maxDays) * barAreaWidth);
            const waitW = bar.mandatoryWaitDays
              ? (bar.mandatoryWaitDays / maxDays) * barAreaWidth
              : 0;
            const isSelected = bar.id === activeId;

            return (
              <g
                key={bar.id}
                role="button"
                tabIndex={0}
                aria-label={`${bar.label}: ${bar.displayWindow}. ${bar.rule}`}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setActiveId(bar.id)}
                onFocus={() => setActiveId(bar.id)}
                onClick={() => setActiveId(bar.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(bar.id);
                  }
                }}
              >
                <rect
                  x={0}
                  y={y - 2}
                  width={510}
                  height={rowHeight - 2}
                  rx={4}
                  fill={
                    isSelected
                      ? 'rgba(29, 161, 242, 0.14)'
                      : 'rgba(255, 255, 255, 0.001)'
                  }
                />
                <text
                  x={chartLeft - 8}
                  y={y + 13}
                  textAnchor="end"
                  fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                  fontSize="10.5"
                  fontWeight={isSelected ? 600 : 400}
                >
                  {bar.shortLabel}
                </text>

                {/* Base bar */}
                <rect
                  x={chartLeft}
                  y={y + 4}
                  width={w}
                  height={12}
                  rx={2.5}
                  fill={barColor(bar.category)}
                  opacity={isSelected ? 1 : 0.85}
                />

                {/* 14d striped mandatory wait overlay for Amazon FBA Inbound */}
                {waitW > 0 && (
                  <rect
                    x={chartLeft}
                    y={y + 4}
                    width={waitW}
                    height={12}
                    rx={2}
                    fill="url(#wf-wait-stripe)"
                    stroke="#38BDF8"
                    strokeWidth="0.75"
                  />
                )}

                <text
                  x={chartLeft + w + 6}
                  y={y + 13}
                  fill={isSelected ? '#FFFFFF' : '#E2E8F0'}
                  fontSize="10"
                  fontWeight="600"
                >
                  {bar.displayWindow}
                </text>
              </g>
            );
          })}

          {/* Legend */}
          <g transform="translate(8, 333)">
            <rect x="0" y="-8" width="8" height="8" rx="1.5" fill="#DC2626" />
            <text x="12" y="-1" fill="#CBD5E1" fontSize="9.5">
              3–7d urgent
            </text>
            <rect x="78" y="-8" width="8" height="8" rx="1.5" fill="#38BDF8" />
            <text x="90" y="-1" fill="#CBD5E1" fontSize="9.5">
              14–30d window
            </text>
            <rect
              x="170"
              y="-8"
              width="10"
              height="8"
              rx="1.5"
              fill="url(#wf-wait-stripe)"
              stroke="#38BDF8"
              strokeWidth="0.6"
            />
            <text x="184" y="-1" fill="#CBD5E1" fontSize="9.5">
              *14d mandatory wait
            </text>
            <rect x="290" y="-8" width="8" height="8" rx="1.5" fill="#34D399" />
            <text x="302" y="-1" fill="#CBD5E1" fontSize="9.5">
              45–60d (90d is US only)
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive Tooltip / Readout */}
      <div
        aria-live="polite"
        className="mt-3 rounded-lg border border-slate-700 bg-wf-navy-900 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-white">{activeBar.label}</span>
          <span className="font-mono text-[11px] font-medium text-wf-blue-brand wf-tabular">
            Window: {activeBar.displayWindow}
            {activeBar.note ? ` · ${activeBar.note}` : ''}
          </span>
        </div>
        <p className="mt-1 text-slate-300">{activeBar.rule}</p>
      </div>
    </div>
  );
}

export const GMV_STEPS_CR = [1, 2, 3, 5, 10, 15, 25, 50] as const;

export const CATEGORY_OPTIONS = [
  { id: 'fashion', label: 'Apparel / Fashion', multiplier: 1.25 },
  { id: 'electronics', label: 'Electronics / Accessories', multiplier: 1.15 },
  { id: 'home', label: 'Home & Kitchen', multiplier: 1.05 },
  { id: 'beauty', label: 'Beauty & Personal Care', multiplier: 1.0 },
  { id: 'fmcg', label: 'FMCG / Food', multiplier: 0.95 },
] as const;

export const CADENCE_OPTIONS = [
  { id: 'monthly', label: 'Monthly / Day-30 Close', multiplier: 1.0 },
  { id: 'biweekly', label: 'Bi-Weekly Manual', multiplier: 0.75 },
  { id: 'weekly', label: 'Weekly Manual', multiplier: 0.55 },
] as const;

export interface EstimatorInput {
  gmvCr: number;
  marketplacePct: number; // 0..100
  quickCommercePct: number; // 0..100
  d2cPct: number; // 0..100
  categoryMultiplier: number;
  codSharePct: number; // 0..80
  cadenceMultiplier: number;
}

export interface EstimatorOutput {
  rLowPct: number;
  rMidPct: number;
  rHighPct: number;
  monthlyMidLakhs: number;
  annualizedCr: number;
  urgent15dLakhs: number;
  rD2cPct: number;
}

export function calculateGmvLeakage(input: EstimatorInput): EstimatorOutput {
  const gLakhs = 100 * input.gmvCr;
  const wm = input.marketplacePct / 100;
  const wq = input.quickCommercePct / 100;
  const wd = input.d2cPct / 100;
  const c = input.codSharePct / 100;

  const rm = 1.65;
  const rq = 2.1;
  const rd = 0.35 * (1 - c) + 1.4 * c + 0.5;

  const rawMid = (wm * rm + wq * rq + wd * rd) * input.categoryMultiplier * input.cadenceMultiplier;
  const rMidPct = Math.min(3.8, Math.max(0.8, rawMid));
  const rLowPct = Math.max(0.6, 0.7 * rMidPct);
  const rHighPct = Math.min(4.0, 1.3 * rMidPct);

  const monthlyMidLakhs = gLakhs * (rMidPct / 100);
  const annualizedCr = (monthlyMidLakhs * 12) / 100;
  const urgent15dLakhs = 0.62 * monthlyMidLakhs;

  return {
    rLowPct,
    rMidPct,
    rHighPct,
    monthlyMidLakhs,
    annualizedCr,
    urgent15dLakhs,
    rD2cPct: rd,
  };
}

export function rebalanceChannelMix(
  changed: 'm' | 'q' | 'd',
  newValue: number,
  current: { m: number; q: number; d: number }
): { m: number; q: number; d: number } {
  const v = Math.min(100, Math.max(0, Math.round(newValue)));
  const remainder = 100 - v;

  const distribute = (a: number, b: number): [number, number] => {
    const sum = a + b;
    if (sum === 0) {
      const first = Math.floor(remainder / 2);
      return [first, remainder - first];
    }
    const first = Math.round((remainder * a) / sum);
    return [first, remainder - first];
  };

  if (changed === 'm') {
    const [q, d] = distribute(current.q, current.d);
    return { m: v, q, d };
  }
  if (changed === 'q') {
    const [m, d] = distribute(current.m, current.d);
    return { m, q: v, d };
  }
  const [m, q] = distribute(current.m, current.q);
  return { m, q, d: v };
}

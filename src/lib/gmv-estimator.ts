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
  marketplacePct: number; // non-negative; normalized proportionally if sum !== 100
  quickCommercePct: number; // non-negative; normalized proportionally if sum !== 100
  d2cPct: number; // non-negative; normalized proportionally if sum !== 100
  categoryMultiplier: number;
  codSharePct: number; // clamped to 0..80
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
  channelNormalized: boolean;
  effectiveMix: {
    marketplacePct: number;
    quickCommercePct: number;
    d2cPct: number;
  };
}

/**
 * Estimates monthly marketplace, Quick Commerce, and D2C/COD leakage.
 *
 * Channel mix invariant:
 * - Negative channel inputs are clamped to 0.
 * - Positive non-100 channel totals are normalized proportionally to sum to 100%.
 * - Throws a RangeError when the channel total is <= 0 or required numbers are non-finite.
 */
export function calculateGmvLeakage(input: EstimatorInput): EstimatorOutput {
  if (
    !Number.isFinite(input.gmvCr) ||
    input.gmvCr < 0 ||
    !Number.isFinite(input.categoryMultiplier) ||
    input.categoryMultiplier <= 0 ||
    !Number.isFinite(input.cadenceMultiplier) ||
    input.cadenceMultiplier <= 0 ||
    !Number.isFinite(input.codSharePct) ||
    !Number.isFinite(input.marketplacePct) ||
    !Number.isFinite(input.quickCommercePct) ||
    !Number.isFinite(input.d2cPct)
  ) {
    throw new RangeError('Estimator inputs must be finite positive numbers.');
  }

  const mRaw = Math.max(0, input.marketplacePct);
  const qRaw = Math.max(0, input.quickCommercePct);
  const dRaw = Math.max(0, input.d2cPct);
  const channelSum = mRaw + qRaw + dRaw;

  if (channelSum <= 0) {
    throw new RangeError('Channel mix percentages must sum to more than 0.');
  }

  const wm = mRaw / channelSum;
  const wq = qRaw / channelSum;
  const wd = dRaw / channelSum;
  const channelNormalized = Math.abs(channelSum - 100) > 1e-6;

  const gLakhs = 100 * input.gmvCr;
  const clampedCodPct = Math.min(80, Math.max(0, input.codSharePct));
  const c = clampedCodPct / 100;

  const rm = 1.65;
  const rq = 2.1;
  const rd = 0.35 * (1 - c) + 1.4 * c + 0.5;

  const rawMid =
    (wm * rm + wq * rq + wd * rd) *
    input.categoryMultiplier *
    input.cadenceMultiplier;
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
    channelNormalized,
    effectiveMix: {
      marketplacePct: wm * 100,
      quickCommercePct: wq * 100,
      d2cPct: wd * 100,
    },
  };
}

export function rebalanceChannelMix(
  changed: 'm' | 'q' | 'd',
  newValue: number,
  current: { m: number; q: number; d: number }
): { m: number; q: number; d: number } {
  const safeVal = Number.isFinite(newValue) ? newValue : 0;
  const v = Math.min(100, Math.max(0, Math.round(safeVal)));
  const remainder = 100 - v;

  const distribute = (a: number, b: number): [number, number] => {
    const safeA = Number.isFinite(a) ? Math.max(0, a) : 0;
    const safeB = Number.isFinite(b) ? Math.max(0, b) : 0;
    const sum = safeA + safeB;
    if (sum === 0) {
      const first = Math.floor(remainder / 2);
      return [first, remainder - first];
    }
    const first = Math.round((remainder * safeA) / sum);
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

import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import {
  calculateGmvLeakage,
  rebalanceChannelMix,
} from '/tmp/wf-unit/lib/gmv-estimator.js';
import {
  getWhatsAppHref,
  normalizeBasePath,
  withBasePath,
} from '/tmp/wf-unit/config/site-config.js';

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  assert.ok(buf.subarray(0, 8).equals(sig), `${filePath} must be a valid PNG`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

test('normalizeBasePath and withBasePath handle empty, missing, and trailing slashes', () => {
  assert.equal(normalizeBasePath(''), '');
  assert.equal(normalizeBasePath('/'), '');
  assert.equal(normalizeBasePath('///'), '');
  assert.equal(normalizeBasePath('subpath'), '/subpath');
  assert.equal(normalizeBasePath('subpath/'), '/subpath');
  assert.equal(normalizeBasePath('///subpath///'), '/subpath');

  assert.equal(withBasePath('/Waterfalls.png', ''), '/Waterfalls.png');
  assert.equal(withBasePath('Waterfalls.png', ''), '/Waterfalls.png');
  assert.equal(withBasePath('/Waterfalls.png', '/'), '/Waterfalls.png');
  assert.equal(withBasePath('/Waterfalls.png', 'repo'), '/repo/Waterfalls.png');
  assert.equal(withBasePath('/Waterfalls.png', '/repo/'), '/repo/Waterfalls.png');
  assert.equal(withBasePath('///channels/', '///repo///'), '/repo/channels/');
  assert.equal(withBasePath('/', '/repo/'), '/repo/');
  assert.equal(withBasePath('', ''), '/');
});

test('BrandMark image attributes match natural PNG dimensions', () => {
  const waterfalls = readPngDimensions('/app/public/Waterfalls.png');
  const avatar = readPngDimensions('/app/public/Avatar.png');
  const brandSrc = fs.readFileSync('/app/src/components/BrandMark.tsx', 'utf8');

  assert.deepEqual(waterfalls, { width: 891, height: 148 });
  assert.deepEqual(avatar, { width: 1080, height: 1080 });
  assert.match(brandSrc, /width=\{891\}/);
  assert.match(brandSrc, /height=\{148\}/);
  assert.match(brandSrc, /width=\{32\}/);
  assert.match(brandSrc, /height=\{32\}/);
});

test('getWhatsAppHref returns CFO-appropriate Email Pilot Desk fallback when unconfigured', () => {
  const wa = getWhatsAppHref('Test message');
  assert.equal(wa.isConfigured, false);
  assert.equal(wa.label, 'Email Pilot Desk');
  assert.ok(wa.href.startsWith('mailto:'));
  assert.ok(!/configure|fallback|\[INSERT_/i.test(wa.label));
});

test('calculateGmvLeakage matches ₹5 Cr Fashion reference case', () => {
  const res = calculateGmvLeakage({
    gmvCr: 5,
    marketplacePct: 60,
    quickCommercePct: 0,
    d2cPct: 40,
    categoryMultiplier: 1.25, // Apparel / Fashion
    codSharePct: 60,
    cadenceMultiplier: 1.0, // Monthly
  });

  assert.equal(res.channelNormalized, false);
  assert.equal(res.rLowPct.toFixed(2), '1.38');
  assert.equal(res.rMidPct.toFixed(2), '1.98');
  assert.equal(res.rHighPct.toFixed(2), '2.57');
  assert.equal(res.monthlyMidLakhs.toFixed(2), '9.89');
  assert.equal(res.annualizedCr.toFixed(2), '1.19');
  assert.equal(res.urgent15dLakhs.toFixed(2), '6.13');
});

test('calculateGmvLeakage matches ₹1 Cr Beauty reference case', () => {
  const res = calculateGmvLeakage({
    gmvCr: 1,
    marketplacePct: 55,
    quickCommercePct: 15,
    d2cPct: 30,
    categoryMultiplier: 1.0, // Beauty & Personal Care
    codSharePct: 55,
    cadenceMultiplier: 1.0, // Monthly
  });

  assert.equal(res.channelNormalized, false);
  assert.equal(res.rLowPct.toFixed(2), '1.16');
  assert.equal(res.rMidPct.toFixed(2), '1.65');
  assert.equal(res.rHighPct.toFixed(2), '2.15');
  assert.equal(res.monthlyMidLakhs.toFixed(2), '1.65');
  assert.equal(res.annualizedCr.toFixed(2), '0.20');
  assert.equal(res.urgent15dLakhs.toFixed(2), '1.02');
});

test('calculateGmvLeakage normalizes non-100 positive channel totals and rejects zero/invalid inputs', () => {
  const normalized = calculateGmvLeakage({
    gmvCr: 5,
    marketplacePct: 30,
    quickCommercePct: 0,
    d2cPct: 20, // sum = 50 => normalizes to 60/0/40
    categoryMultiplier: 1.25,
    codSharePct: 60,
    cadenceMultiplier: 1.0,
  });

  assert.equal(normalized.channelNormalized, true);
  assert.equal(normalized.effectiveMix.marketplacePct, 60);
  assert.equal(normalized.effectiveMix.quickCommercePct, 0);
  assert.equal(normalized.effectiveMix.d2cPct, 40);
  assert.equal(normalized.monthlyMidLakhs.toFixed(2), '9.89');

  // Negative channel values clamp to 0 before normalization
  const negClamped = calculateGmvLeakage({
    gmvCr: 5,
    marketplacePct: 60,
    quickCommercePct: -20,
    d2cPct: 40,
    categoryMultiplier: 1.25,
    codSharePct: 60,
    cadenceMultiplier: 1.0,
  });
  assert.equal(negClamped.effectiveMix.quickCommercePct, 0);
  assert.equal(negClamped.monthlyMidLakhs.toFixed(2), '9.89');

  // COD clamps to 0..80
  const codHigh = calculateGmvLeakage({
    gmvCr: 1,
    marketplacePct: 0,
    quickCommercePct: 0,
    d2cPct: 100,
    categoryMultiplier: 1.0,
    codSharePct: 120,
    cadenceMultiplier: 1.0,
  });
  assert.ok(Math.abs(codHigh.rD2cPct - (0.35 * 0.2 + 1.4 * 0.8 + 0.5)) < 1e-9);

  // Lower and upper rate clamps
  const floor = calculateGmvLeakage({
    gmvCr: 1,
    marketplacePct: 0,
    quickCommercePct: 0,
    d2cPct: 100,
    categoryMultiplier: 0.95,
    codSharePct: 0,
    cadenceMultiplier: 0.55,
  });
  assert.equal(floor.rMidPct, 0.8);
  assert.equal(floor.rLowPct, 0.6);

  const ceiling = calculateGmvLeakage({
    gmvCr: 50,
    marketplacePct: 0,
    quickCommercePct: 100,
    d2cPct: 0,
    categoryMultiplier: 3.0,
    codSharePct: 80,
    cadenceMultiplier: 1.0,
  });
  assert.equal(ceiling.rMidPct, 3.8);
  assert.equal(ceiling.rHighPct, 4.0);

  assert.throws(
    () =>
      calculateGmvLeakage({
        gmvCr: 5,
        marketplacePct: 0,
        quickCommercePct: 0,
        d2cPct: 0,
        categoryMultiplier: 1.0,
        codSharePct: 50,
        cadenceMultiplier: 1.0,
      }),
    RangeError
  );
});

test('rebalanceChannelMix always sums to 100 across edge cases', () => {
  const fromZero = rebalanceChannelMix('m', 40, { m: 100, q: 0, d: 0 });
  assert.equal(fromZero.m + fromZero.q + fromZero.d, 100);
  assert.equal(fromZero.m, 40);

  const maxed = rebalanceChannelMix('q', 100, { m: 55, q: 15, d: 30 });
  assert.deepEqual(maxed, { m: 0, q: 100, d: 0 });

  const clamped = rebalanceChannelMix('d', -15, { m: 55, q: 15, d: 30 });
  assert.equal(clamped.d, 0);
  assert.equal(clamped.m + clamped.q + clamped.d, 100);
});

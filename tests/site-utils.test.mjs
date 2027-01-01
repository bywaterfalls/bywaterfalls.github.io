import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import {
  calculateGmvLeakage,
  rebalanceChannelMix,
} from '/tmp/wf-unit/lib/gmv-estimator.js';
import {
  SITE_CONFIG,
  getPilotEmailHref,
  normalizeBasePath,
  withBasePath,
} from '/tmp/wf-unit/config/site-config.js';

function readPngHeader(filePath) {
  const buf = fs.readFileSync(filePath);
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  assert.ok(buf.subarray(0, 8).equals(sig), `${filePath} must be a valid PNG`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    colorType: buf[25],
  };
}

test('SITE_CONFIG reflects live custom domain, email, and Gajapati location', () => {
  assert.equal(SITE_CONFIG.siteUrl, 'https://bywaterfalls.com');
  assert.equal(SITE_CONFIG.contactEmail, 'madhav@bywaterfalls.com');
  assert.equal(SITE_CONFIG.partnersEmail, 'madhav@bywaterfalls.com');
  assert.equal(SITE_CONFIG.privacyEmail, 'madhav@bywaterfalls.com');
  assert.equal(SITE_CONFIG.securityEmail, 'madhav@bywaterfalls.com');
  assert.equal(SITE_CONFIG.location, 'Gajapati, Odisha, India');
  assert.equal(SITE_CONFIG.shortLocation, 'Odisha, India · Pan-India Remote');
  assert.equal(SITE_CONFIG.lastReviewedLabel, 'January 2027');
  assert.equal(SITE_CONFIG.lastReviewedIso, '2027-01-01');
});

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

test('Brand assets, favicon.ico, and apple-touch-icon.png match expected specs', () => {
  const waterfalls = readPngHeader('/app/public/Waterfalls.png');
  const avatar = readPngHeader('/app/public/Avatar.png');
  const touch = readPngHeader('/app/public/apple-touch-icon.png');
  const ico = fs.readFileSync('/app/public/favicon.ico');
  const cname = fs.readFileSync('/app/public/CNAME', 'utf8').trim();
  const brandSrc = fs.readFileSync('/app/src/components/BrandMark.tsx', 'utf8');

  assert.deepEqual(waterfalls, { width: 884, height: 140, colorType: 6 }); // RGBA transparent
  assert.equal(avatar.width, 1080);
  assert.equal(avatar.height, 1080);
  assert.equal(touch.width, 180);
  assert.equal(touch.height, 180);
  assert.equal(ico.readUInt16LE(2), 1); // ICO type
  assert.equal(ico.readUInt16LE(4), 3); // 16/32/48 frames
  assert.equal(cname, 'bywaterfalls.com');
  assert.match(brandSrc, /width=\{884\}/);
  assert.match(brandSrc, /height=\{140\}/);
  assert.match(brandSrc, /width=\{32\}/);
  assert.match(brandSrc, /height=\{32\}/);
});

test('getPilotEmailHref generates pre-filled mailto link to madhav@bywaterfalls.com', () => {
  const href = getPilotEmailHref();
  assert.ok(href.startsWith('mailto:madhav@bywaterfalls.com?subject='));
  assert.ok(!/whatsapp|INSERT_/i.test(href));
});

test('calculateGmvLeakage matches ₹5 Cr Fashion reference case', () => {
  const res = calculateGmvLeakage({
    gmvCr: 5,
    marketplacePct: 60,
    quickCommercePct: 0,
    d2cPct: 40,
    categoryMultiplier: 1.25,
    codSharePct: 60,
    cadenceMultiplier: 1.0,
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
    categoryMultiplier: 1.0,
    codSharePct: 55,
    cadenceMultiplier: 1.0,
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
    d2cPct: 20,
    categoryMultiplier: 1.25,
    codSharePct: 60,
    cadenceMultiplier: 1.0,
  });

  assert.equal(normalized.channelNormalized, true);
  assert.equal(normalized.effectiveMix.marketplacePct, 60);
  assert.equal(normalized.effectiveMix.quickCommercePct, 0);
  assert.equal(normalized.effectiveMix.d2cPct, 40);
  assert.equal(normalized.monthlyMidLakhs.toFixed(2), '9.89');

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
  const maxed = rebalanceChannelMix('q', 100, { m: 55, q: 15, d: 30 });
  assert.deepEqual(maxed, { m: 0, q: 100, d: 0 });
  const clamped = rebalanceChannelMix('d', -15, { m: 55, q: 15, d: 30 });
  assert.equal(clamped.d, 0);
  assert.equal(clamped.m + clamped.q + clamped.d, 100);
});

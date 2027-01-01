/**
 * Centralized configuration for Waterfalls (https://bywaterfalls.com/).
 *
 * Optional build-time overrides can be supplied via NEXT_PUBLIC_* environment
 * variables (see .env.example). When Calendly or form webhooks are omitted,
 * all booking and inquiry CTAs route cleanly to pre-filled mailto: links at
 * madhav@bywaterfalls.com.
 */

export function normalizeBasePath(raw: string): string {
  const trimmed = raw.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

const PRIMARY_EMAIL = 'madhav@bywaterfalls.com';

export const SITE_CONFIG = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') ||
    'https://bywaterfalls.com',
  basePath: normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH ?? ''),
  brandName: 'Waterfalls',
  legalEntity: "Madhav Pani, Sole Proprietor, trading as 'Waterfalls'",
  legalOwner: 'Madhav Pani',
  location: 'Gajapati, Odisha, India',
  shortLocation: 'Odisha, India · Pan-India Remote',

  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || PRIMARY_EMAIL,
  partnersEmail:
    process.env.NEXT_PUBLIC_PARTNERS_EMAIL?.trim() || PRIMARY_EMAIL,
  privacyEmail:
    process.env.NEXT_PUBLIC_PRIVACY_EMAIL?.trim() || PRIMARY_EMAIL,
  securityEmail:
    process.env.NEXT_PUBLIC_SECURITY_EMAIL?.trim() || PRIMARY_EMAIL,

  // Full HTTPS scheduling link (e.g. "https://calendly.com/...")
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || '',
  // Full HTTPS Formspree/Web3Forms endpoint URL
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || '',
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || '',

  lastReviewedLabel: 'January 2027',
  lastReviewedIso: '2027-01-01',
  ogImagePath: '/Avatar.png',
} as const;

export const PLATFORM_LIST = {
  marketplaces: [
    'Amazon.in',
    'Flipkart',
    'Myntra',
    'Nykaa',
    'Meesho',
    'AJIO',
  ],
  quickCommerce: ['Blinkit', 'Zepto', 'Swiggy Instamart'],
  d2cAnd3pl: ['Shopify', 'Shiprocket', 'Delhivery', 'XpressBees'],
  paymentGateways: ['Razorpay', 'Cashfree', 'PayU', 'Stripe'],
} as const;

export const NAV_ITEMS = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Channels & Deadlines', href: '/channels/' },
  { label: 'Security', href: '/security/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Partners', href: '/partners/' },
] as const;

/**
 * Joins a relative asset or route path against `basePath`, stripping trailing
 * slashes from `basePath` and guaranteeing a single leading slash with zero
 * double slashes.
 */
export function withBasePath(
  path: string,
  basePath: string = SITE_CONFIG.basePath
): string {
  const base = normalizeBasePath(basePath);
  const cleanedPath = path.trim().replace(/^\/+/, '');
  if (!cleanedPath) return base ? `${base}/` : '/';
  return `${base}/${cleanedPath}`;
}

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || trimmed.startsWith('[INSERT_') || trimmed.includes('your_');
}

export function hasConfiguredCalendly(): boolean {
  return (
    !isPlaceholderValue(SITE_CONFIG.calendlyUrl) &&
    /^https?:\/\//i.test(SITE_CONFIG.calendlyUrl)
  );
}

export function hasConfiguredFormEndpoint(): boolean {
  if (
    !isPlaceholderValue(SITE_CONFIG.formEndpoint) &&
    /^https?:\/\//i.test(SITE_CONFIG.formEndpoint)
  ) {
    return true;
  }
  return !isPlaceholderValue(SITE_CONFIG.web3formsAccessKey);
}

export function buildMailtoUrl(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getPilotEmailHref(subject?: string, body?: string): string {
  return buildMailtoUrl(
    SITE_CONFIG.contactEmail,
    subject || 'Waterfalls 24-Hour Pilot Inquiry',
    body ||
      'Hi Waterfalls Pilot Desk,\n\nI would like to discuss a read-only, Zero-PII CSV 24-hour pilot for our brand.\n\nBrand:\nMonthly GMV Band:\nPrimary Channels:'
  );
}

/**
 * Formats a rupee integer using Indian comma grouping (e.g., ₹1,40,000).
 */
export function formatInr(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  const abs = Math.abs(rounded);
  return `${sign}₹${abs.toLocaleString('en-IN')}`;
}

/**
 * Formats a value in Lakhs with 2 decimal places (e.g., ₹11.42L).
 */
export function formatLakhs(lakhs: number): string {
  return `₹${lakhs.toFixed(2)}L`;
}

/**
 * Formats a value in Crores with 2 decimal places (e.g., ₹1.19 Cr).
 */
export function formatCrores(crores: number): string {
  return `₹${crores.toFixed(2)} Cr`;
}

export const LEGAL_FOOTER_DISCLOSURE = `© 2027 Waterfalls. Operated by Madhav Pani, Sole Proprietor, trading as "Waterfalls" (Gajapati, Odisha, India). Waterfalls is an independent commercial data-reconciliation and cash-recovery service and is not a practicing Chartered Accountancy firm, statutory auditor, tax practitioner, or legal counsel. Platform names (Amazon.in, Flipkart, Myntra, Nykaa, Meesho, AJIO, Blinkit, Zepto, Swiggy Instamart, Shopify, Shiprocket, Delhivery, XpressBees, Razorpay, Cashfree, PayU, Stripe) are trademarks of their respective owners; Waterfalls independently processes client-exported read-only CSVs and implies no official endorsement or affiliation. All illustrative recovery models and calculators are for planning demonstration only; actual engagements are governed exclusively by signed Master Services Agreements (MSA) or Partner Agreements subject to Gajapati, Odisha jurisdiction. Grievance Officer (IT Rules 2011 / DPDP Act 2023): Madhav Pani · ${SITE_CONFIG.privacyEmail}`;

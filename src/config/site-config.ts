/**
 * Centralized configuration for Waterfalls (https://bywaterfalls.github.io/).
 *
 * All deployment-specific contact endpoints and custom-domain email addresses
 * can be supplied at build time via NEXT_PUBLIC_* environment variables
 * (see .env.example). When WhatsApp, Calendly, or form webhooks are omitted,
 * the UI falls back cleanly to direct email workflows.
 */

export function normalizeBasePath(raw: string): string {
  const trimmed = raw.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

const DEFAULT_EMAIL = 'madhavpani2209@gmail.com';

export const SITE_CONFIG = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') ||
    'https://bywaterfalls.github.io',
  basePath: normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH ?? ''),
  brandName: 'Waterfalls',
  legalEntity: "Madhav Pani, Sole Proprietor, trading as 'Waterfalls'",
  legalOwner: 'Madhav Pani',
  location: 'Bhubaneswar, Odisha, India',
  shortLocation: 'Bhubaneswar, Odisha',

  // Override via NEXT_PUBLIC_*_EMAIL once custom-domain mailboxes are live
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_EMAIL,
  partnersEmail:
    process.env.NEXT_PUBLIC_PARTNERS_EMAIL?.trim() || DEFAULT_EMAIL,
  privacyEmail:
    process.env.NEXT_PUBLIC_PRIVACY_EMAIL?.trim() || DEFAULT_EMAIL,
  securityEmail:
    process.env.NEXT_PUBLIC_SECURITY_EMAIL?.trim() || DEFAULT_EMAIL,

  // Digits only with country code (e.g. "919XXXXXXXXX")
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || '',
  // Full HTTPS scheduling link (e.g. "https://calendly.com/...")
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || '',
  // Full HTTPS Formspree/Web3Forms endpoint URL
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || '',
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || '',

  lastReviewedLabel: 'December 2026',
  lastReviewedIso: '2026-12-31',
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
 * Joins a relative asset or route path against `basePath`, normalizing empty,
 * non-leading-slash, and trailing-slash values without producing double slashes.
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

export function hasConfiguredWhatsApp(): boolean {
  return (
    !isPlaceholderValue(SITE_CONFIG.whatsappNumber) &&
    /^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber.replace(/\D/g, ''))
  );
}

export function buildWhatsAppUrl(
  message: string,
  fallbackEmail: string = SITE_CONFIG.contactEmail
): string {
  const encoded = encodeURIComponent(message);
  if (hasConfiguredWhatsApp()) {
    const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `mailto:${fallbackEmail}?subject=${encodeURIComponent(
    'Waterfalls Pilot Desk Inquiry'
  )}&body=${encoded}`;
}

export function getWhatsAppHref(
  message: string,
  fallbackEmail: string = SITE_CONFIG.contactEmail
): {
  href: string;
  isConfigured: boolean;
  label: string;
} {
  const configured = hasConfiguredWhatsApp();
  return {
    href: buildWhatsAppUrl(message, fallbackEmail),
    isConfigured: configured,
    label: configured
      ? `+${SITE_CONFIG.whatsappNumber.replace(/\D/g, '')}`
      : 'Email Pilot Desk',
  };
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

export const LEGAL_FOOTER_DISCLOSURE = `© 2026 Waterfalls. Operated by Madhav Pani, Sole Proprietor, trading as "Waterfalls" (Bhubaneswar, Odisha, India). Waterfalls is an independent commercial data-reconciliation and cash-recovery service and is not a practicing Chartered Accountancy firm, statutory auditor, tax practitioner, or legal counsel. Platform names (Amazon.in, Flipkart, Myntra, Nykaa, Meesho, AJIO, Blinkit, Zepto, Swiggy Instamart, Shopify, Shiprocket, Delhivery, XpressBees, Razorpay, Cashfree, PayU, Stripe) are trademarks of their respective owners; Waterfalls independently processes client-exported read-only CSVs and implies no official endorsement or affiliation. All illustrative recovery models and calculators are for planning demonstration only; actual engagements are governed exclusively by signed Master Services Agreements (MSA) or Partner Agreements subject to Bhubaneswar, Odisha jurisdiction. Grievance Officer (IT Rules 2011 / DPDP Act 2023): Madhav Pani · ${SITE_CONFIG.privacyEmail}`;

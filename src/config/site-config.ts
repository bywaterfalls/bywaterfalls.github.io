/**
 * Centralized configuration for Waterfalls (https://bywaterfalls.github.io/).
 *
 * Domain migration checklist (once custom domain is registered):
 * - Swap `siteUrl` to "https://yourdomain.com"
 * - Swap `contactEmail` -> "hello@yourdomain.com"
 * - Swap `partnersEmail` -> "partners@yourdomain.com"
 * - Swap `privacyEmail` -> "privacy@yourdomain.com"
 * - Swap `securityEmail` -> "security@yourdomain.com"
 * - Replace `whatsappNumber` with real digits (country code 91, no + or spaces)
 * - Replace `calendlyUrl` with live scheduling URL
 * - Replace `formEndpoint` with live Formspree/Web3Forms endpoint URL
 */

export const SITE_CONFIG = {
  siteUrl: 'https://bywaterfalls.github.io',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  brandName: 'Waterfalls',
  legalEntity: "Madhav Pani, Sole Proprietor, trading as 'Waterfalls'",
  legalOwner: 'Madhav Pani',
  location: 'Bhubaneswar, Odisha, India',
  shortLocation: 'Bhubaneswar, Odisha',

  // Swap to hello@yourdomain.com once custom domain is registered
  contactEmail: 'madhavpani2209@gmail.com',
  // Swap to partners@yourdomain.com once custom domain is registered
  partnersEmail: 'madhavpani2209@gmail.com',
  // Swap to privacy@yourdomain.com once custom domain is registered
  privacyEmail: 'madhavpani2209@gmail.com',
  // Swap to security@yourdomain.com once custom domain is registered
  securityEmail: 'madhavpani2209@gmail.com',

  whatsappNumber: '[INSERT_WHATSAPP_NUMBER_WITH_91]',
  calendlyUrl: '[INSERT_CALENDLY_URL]',
  formEndpoint:
    process.env.NEXT_PUBLIC_FORM_ENDPOINT ??
    '[INSERT_FORMSPREE_OR_WEB3FORMS_ENDPOINT]',
  web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '',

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

export function withBasePath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.basePath}${normalized}`;
}

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || trimmed.startsWith('[INSERT_') || trimmed.includes('your_');
}

export function hasConfiguredWhatsApp(): boolean {
  return !isPlaceholderValue(SITE_CONFIG.whatsappNumber) && /^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber.replace(/\D/g, ''));
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (hasConfiguredWhatsApp()) {
    const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    'Waterfalls WhatsApp Pilot Desk Inquiry'
  )}&body=${encoded}`;
}

export function getWhatsAppHref(message: string): {
  href: string;
  isConfigured: boolean;
  label: string;
} {
  const configured = hasConfiguredWhatsApp();
  return {
    href: buildWhatsAppUrl(message),
    isConfigured: configured,
    label: configured ? `+${SITE_CONFIG.whatsappNumber.replace(/\D/g, '')}` : 'WhatsApp Desk (configure number)',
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

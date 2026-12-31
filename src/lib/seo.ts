import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/config/site-config';

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  ogType = 'website',
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImagePath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type: ogType,
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1080,
          height: 1080,
          alt: `${SITE_CONFIG.brandName} — Zero-Login Marketplace & 3PL Cash Recovery`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function getOrganizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalEntity,
    url: `${SITE_CONFIG.siteUrl}/`,
    logo: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImagePath}`,
    email: SITE_CONFIG.contactEmail,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bhubaneswar',
      addressRegion: 'Odisha',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: SITE_CONFIG.contactEmail,
        areaServed: 'IN',
        availableLanguage: ['en'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'security',
        email: SITE_CONFIG.securityEmail,
        areaServed: 'IN',
      },
    ],
    description:
      'Independent Indian B2B commercial data-reconciliation and cash-recovery service processing read-only, Zero-PII CSV exports within a 24-hour SLA. Not a practicing Chartered Accountancy firm, statutory auditor, or legal counsel.',
  };
}

export function getWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.siteUrl}/#website`,
    url: `${SITE_CONFIG.siteUrl}/`,
    name: SITE_CONFIG.brandName,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
  };
}

export function getBreadcrumbNode(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_CONFIG.siteUrl}${items[items.length - 1].path}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.siteUrl}${item.path}`,
    })),
  };
}

export function getServiceNode(path: string, name: string, description: string) {
  return {
    '@type': 'Service',
    '@id': `${SITE_CONFIG.siteUrl}${path}#service`,
    name,
    serviceType: 'Commercial Data Reconciliation and Marketplace Cash Recovery',
    provider: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    description,
  };
}

export function buildJsonLdGraph(nodes: Array<Record<string, unknown>>) {
  return {
    '@context': 'https://schema.org',
    '@graph': [getOrganizationNode(), getWebSiteNode(), ...nodes],
  };
}

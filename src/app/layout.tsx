import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SITE_CONFIG } from '@/data/siteData';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Waterfalls — Empowering Businesses with Intelligent Solutions',
  description:
    'Waterfalls is a parent company providing AI-powered business solutions as a service using Machine Learning and Deep Learning on business data.',
  icons: {
    icon: SITE_CONFIG.logoPath,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-inter text-gray-800 bg-white antialiased">{children}</body>
    </html>
  );
}


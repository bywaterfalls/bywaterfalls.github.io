'use client';

import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';
import {
  FOOTER_DOMAIN_LINKS,
  FOOTER_QUICK_LINKS,
  SITE_CONFIG,
  SOCIAL_HANDLES,
} from '@/data/siteData';
import { scrollToSection } from '@/utils/scrollToSection';
import { useDomainContext } from './DomainContext';
import { SocialIcon } from './SocialIcons';

export default function Footer() {
  const { setActiveCategory } = useDomainContext();

  const handleScrollLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href.startsWith('#solution-')) {
      setActiveCategory('all');
      setTimeout(() => scrollToSection(href), 60);
      return;
    }
    scrollToSection(href);
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_1.1fr_1.2fr] gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src={SITE_CONFIG.logoPath}
                alt={`${SITE_CONFIG.companyName} Logo`}
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <div className="flex flex-col items-start">
                <span className="text-xl font-extrabold brand-text-footer">
                  {SITE_CONFIG.companyName}
                </span>
                <span className="water-underline-footer" />
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6">
              A parent company for the future — empowering businesses with AI-driven solutions
              built on machine learning and deep learning.
            </p>

            {/* Social Icons */}
            <div className="flex flex-nowrap items-center gap-2">
              {SOCIAL_HANDLES.map((item) => (
                <a
                  key={item.platform}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className={`social-icon w-9 h-9 shrink-0 bg-gray-800 rounded-lg flex items-center justify-center ${item.hoverClass}`}
                >
                  <SocialIcon platform={item.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollLink(e, link.href)}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Problem Domains */}
          <div>
            <h4 className="text-white font-bold mb-5">Problem Domains</h4>
            <ul className="space-y-3">
              {FOOTER_DOMAIN_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScrollLink(e, item.href)}
                    className="hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleScrollLink(e, '#services')}
                  className="text-accent hover:underline font-medium"
                >
                  View All 10 Domains &rarr;
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-accent transition-colors whitespace-nowrap text-sm sm:text-[15px]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-0.5 shrink-0">
                  <SocialIcon platform="whatsapp" />
                </span>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  {SITE_CONFIG.whatsappLabel}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; 2026 {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            A <span className="text-accent font-semibold">{SITE_CONFIG.companyName}</span> Company
          </p>
        </div>
      </div>
    </footer>
  );
}

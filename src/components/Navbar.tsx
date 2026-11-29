'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/data/siteData';
import { scrollToSection } from '@/utils/scrollToSection';
import RippleButton from './RippleButton';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const container = document.getElementById('scroll-container');
    if (!container) return;

    const handleScroll = () => setScrolled(container.scrollTop > 10);
    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <nav
      id="navbar"
      className={`relative w-full shrink-0 z-50 transition-shadow duration-300 ${
        scrolled ? 'scrolled' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo + Brand */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-3 group"
          >
            <div className="logo-container relative">
              <Image
                src={SITE_CONFIG.logoPath}
                alt={`${SITE_CONFIG.companyName} Logo`}
                width={48}
                height={48}
                priority
                className="h-12 w-auto transition-transform duration-500 group-hover:scale-110"
              />
              <div className="logo-ripple" />
            </div>
            <div className="flex flex-col items-start">
              <span className="brand-text text-2xl font-extrabold tracking-tight">
                {SITE_CONFIG.companyName}
              </span>
              <span className="water-underline" />
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="nav-link water-nav-link text-white/90 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <RippleButton
              href="#contact"
              className="ml-2 px-6 py-2.5 bg-accent text-white font-semibold rounded-full hover:bg-accent-dark transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
            >
              Get Started
            </RippleButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden text-white p-2 focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 w-full z-50 bg-primary-dark border-t border-white/10 shadow-xl">
          <div className="px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="block text-white/90 hover:text-accent font-medium py-2 transition-colors mobile-nav-link"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="block text-center px-6 py-2.5 bg-accent text-white font-semibold rounded-full hover:bg-accent-dark transition-all mt-2 mobile-nav-link"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

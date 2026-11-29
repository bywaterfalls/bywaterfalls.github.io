'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Reveals children with a smooth upward water-like fade as they enter the scroll container.
 * Content remains visible (opacity: 1) during SSR and whenever already near/above the viewport.
 */
export default function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'default' | 'hidden' | 'visible'>('default');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setState('visible');
      return;
    }

    const scrollRoot = document.getElementById('scroll-container');

    const isNearOrAboveViewport = () => {
      const rect = element.getBoundingClientRect();
      const bottomLimit = scrollRoot
        ? scrollRoot.getBoundingClientRect().bottom + 80
        : window.innerHeight + 80;
      return rect.top <= bottomLimit;
    };

    if (isNearOrAboveViewport()) {
      setState('visible');
      return;
    }

    setState('hidden');

    const revealNow = () => {
      setState('visible');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || isNearOrAboveViewport()) {
            revealNow();
            observer.unobserve(entry.target);
          }
        });
      },
      { root: scrollRoot, threshold: 0, rootMargin: '100px 0px 100px 0px' }
    );

    const scrollTarget: HTMLElement | Window = scrollRoot ?? window;
    const handleScroll = () => {
      if (isNearOrAboveViewport()) {
        revealNow();
        observer.disconnect();
        scrollTarget.removeEventListener('scroll', handleScroll);
      }
    };

    observer.observe(element);
    scrollTarget.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      scrollTarget.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const revealClass =
    state === 'hidden' ? 'reveal-hidden' : state === 'visible' ? 'visible' : '';

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal ${revealClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

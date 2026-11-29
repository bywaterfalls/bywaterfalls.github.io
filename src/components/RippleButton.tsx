'use client';

import { useState, type MouseEvent, type ReactNode } from 'react';
import { scrollToSection } from '@/utils/scrollToSection';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface RippleButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  id?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

/**
 * Interactive button or anchor link that spawns an expanding water ripple on click.
 */
export default function RippleButton({
  children,
  className = '',
  href,
  type = 'button',
  disabled = false,
  id,
  onClick,
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handlePress = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    setRipples((prev) => [...prev, { id: Date.now() + Math.random(), x, y, size }]);

    if (href?.startsWith('#')) {
      e.preventDefault();
      scrollToSection(href);
    }

    onClick?.(e);
  };

  const rippleElements = ripples.map((ripple) => (
    <span
      key={ripple.id}
      className="ripple-circle"
      style={{
        width: `${ripple.size}px`,
        height: `${ripple.size}px`,
        left: `${ripple.x}px`,
        top: `${ripple.y}px`,
      }}
      onAnimationEnd={() =>
        setRipples((prev) => prev.filter((item) => item.id !== ripple.id))
      }
    />
  ));

  if (href) {
    return (
      <a id={id} href={href} onClick={handlePress} className={`ripple-btn ${className}`}>
        {children}
        {rippleElements}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      disabled={disabled}
      onClick={handlePress}
      className={`ripple-btn ${className}`}
    >
      {children}
      {rippleElements}
    </button>
  );
}


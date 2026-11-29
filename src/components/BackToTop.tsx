'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const container = document.getElementById('scroll-container');
    if (!container) return;

    const handleScroll = () => setVisible(container.scrollTop > 600);
    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBackToTop = () => {
    const container = document.getElementById('scroll-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      id="back-to-top"
      type="button"
      aria-label="Back to top"
      onClick={handleBackToTop}
      className={`fixed bottom-8 right-8 w-12 h-12 bg-accent text-white rounded-full shadow-lg flex items-center justify-center opacity-0 pointer-events-none hover:bg-accent-dark hover:shadow-xl z-50 ${
        visible ? 'visible' : ''
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function ScrollContainer({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      id="scroll-container"
      tabIndex={-1}
      className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth outline-none"
    >
      {children}
    </div>
  );
}


'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { DomainCategory } from '@/data/siteData';

interface DomainContextValue {
  activeCategory: DomainCategory;
  setActiveCategory: (category: DomainCategory) => void;
  selectedProjectDomain: string;
  setSelectedProjectDomain: (domainTitle: string) => void;
  selectedSolutionFormat: string;
  setSelectedSolutionFormat: (formatValue: string) => void;
}

const DomainContext = createContext<DomainContextValue | null>(null);

export function DomainProvider({ children }: { children: ReactNode }) {
  const [activeCategory, setActiveCategory] = useState<DomainCategory>('all');
  const [selectedProjectDomain, setSelectedProjectDomain] = useState<string>('');
  const [selectedSolutionFormat, setSelectedSolutionFormat] = useState<string>('');

  return (
    <DomainContext.Provider
      value={{
        activeCategory,
        setActiveCategory,
        selectedProjectDomain,
        setSelectedProjectDomain,
        selectedSolutionFormat,
        setSelectedSolutionFormat,
      }}
    >
      {children}
    </DomainContext.Provider>
  );
}

export function useDomainContext() {
  const ctx = useContext(DomainContext);
  if (!ctx) {
    throw new Error('useDomainContext must be used inside DomainProvider');
  }
  return ctx;
}

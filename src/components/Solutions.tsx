'use client';

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS_DOMAINS, DOMAIN_CATEGORIES } from '@/data/siteData';
import { scrollToSection } from '@/utils/scrollToSection';
import { useDomainContext } from './DomainContext';
import DomainIcon from './DomainIcon';
import Reveal from './Reveal';
import WaveDivider from './WaveDivider';

export default function Solutions() {
  const { activeCategory, setActiveCategory, setSelectedProjectDomain } = useDomainContext();

  const filteredDomains =
    activeCategory === 'all'
      ? BUSINESS_DOMAINS
      : BUSINESS_DOMAINS.filter((domain) => domain.category === activeCategory);

  const handleDiscussDomain = (domainTitle: string) => {
    setSelectedProjectDomain(domainTitle);
    scrollToSection('#contact');
  };

  return (
    <section id="solutions" className="relative py-14 pb-20 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-7">
          <span className="inline-block text-accent font-bold text-xs tracking-widest uppercase mb-2">
            ML &amp; DL Solutions
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Domain Problems &amp; <span className="text-accent">AI Solutions</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Explore how Waterfalls solves complex business bottlenecks across all 10 domains using
            custom Machine Learning and Deep Learning architectures.
          </p>
        </Reveal>

        {/* Interactive Category Filter */}
        <Reveal className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {DOMAIN_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-surface text-gray-600 border border-blue-100 hover:border-accent hover:text-primary'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </Reveal>

        {/* Domain Solution Cards (Compact 2-column grid) */}
        <div className="grid lg:grid-cols-2 gap-5">
          {filteredDomains.map((domain, index) => (
            <Reveal key={domain.id} delayMs={(index % 2) * 60} className="h-full">
              <div
                id={`solution-${domain.id}`}
                className="case-card scroll-mt-24 group bg-surface rounded-2xl border border-blue-100 overflow-hidden hover:shadow-lg h-full flex flex-col"
              >
                {/* Compact Header Strip */}
                <div
                  className={`bg-gradient-to-r ${domain.gradient} px-5 py-3.5 flex items-center justify-between gap-3 text-white relative overflow-hidden`}
                >
                  <div className="water-shimmer-overlay" />
                  <div className="flex items-center gap-3 min-w-0 relative z-10">
                    <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                      <DomainIcon icon={domain.icon} className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/80 block">
                        Domain {domain.number} · {domain.categoryLabel}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold leading-snug truncate">
                        {domain.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <span className="text-[11px] font-bold text-red-500 uppercase tracking-wider">
                          Business Problem
                        </span>
                        <p className="mt-1 text-gray-600 text-xs sm:text-sm leading-relaxed">
                          {domain.problem}
                        </p>
                      </div>

                      <div>
                        <span className="text-[11px] font-bold text-accent uppercase tracking-wider">
                          ML &amp; DL Solution
                        </span>
                        <p className="mt-1 text-gray-600 text-xs sm:text-sm leading-relaxed">
                          {domain.mlDlSolution}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-blue-100/80">
                      <p className="text-gray-700 font-semibold text-xs sm:text-sm flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{domain.outcome}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {domain.techniques.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 bg-white border border-blue-100 text-primary text-[11px] font-semibold rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-blue-100/80 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => handleDiscussDomain(domain.title)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-accent hover:text-accent-dark transition-colors group/btn"
                    >
                      <span>Assign a Project in This Domain</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Solutions -> Pricing Wave Divider */}
      <WaveDivider
        viewBox="0 0 1440 80"
        height={60}
        layers={[
          {
            path: 'M0,40 C240,80 480,10 720,40 C960,70 1200,15 1440,45 L1440,80 L0,80 Z',
            fill: 'rgba(240,249,255,0.5)',
            animationClass: 'wave-animate-2',
          },
          {
            path: 'M0,50 C320,10 640,70 960,30 C1120,15 1300,55 1440,35 L1440,80 L0,80 Z',
            fill: '#f0f9ff',
            animationClass: 'wave-animate-1',
          },
        ]}
      />
    </section>
  );
}

'use client';

import { ArrowRight } from 'lucide-react';
import { BUSINESS_DOMAINS } from '@/data/siteData';
import { scrollToSection } from '@/utils/scrollToSection';
import { useDomainContext } from './DomainContext';
import DomainIcon from './DomainIcon';
import Reveal from './Reveal';
import WaveDivider from './WaveDivider';

export default function Services() {
  const { setActiveCategory } = useDomainContext();

  const handleDomainJump = (domainId: string) => {
    setActiveCategory('all');
    setTimeout(() => {
      scrollToSection(`#solution-${domainId}`);
    }, 60);
  };

  return (
    <section id="services" className="relative py-14 pb-20 bg-surface scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-accent font-bold text-xs tracking-widest uppercase mb-2">
            Problem Domains
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary mb-3">
            10 Core Domains We <span className="text-accent">Transform</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            We partner with businesses facing high-impact challenges across these domains —
            building production Machine Learning and Deep Learning solutions tailored to your data.
          </p>
        </Reveal>

        {/* 10 Domain Overview Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {BUSINESS_DOMAINS.map((domain, index) => (
            <Reveal key={domain.id} delayMs={(index % 2) * 60} className="h-full">
              <button
                type="button"
                onClick={() => handleDomainJump(domain.id)}
                className={`service-card group w-full text-left bg-white rounded-xl p-4 sm:p-5 border border-blue-100 hover:shadow-xl ${domain.shadowHover} h-full flex items-start gap-4`}
              >
                <div
                  className={`w-11 h-11 shrink-0 bg-gradient-to-br ${domain.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 relative z-10`}
                >
                  <DomainIcon icon={domain.icon} className="w-5 h-5 text-white" />
                </div>

                <div className="flex-1 min-w-0 relative z-10">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-extrabold text-accent tracking-wider">
                      {domain.number}
                    </span>
                    <span
                      className={`px-2 py-0.5 ${domain.tagStyle} text-[11px] font-semibold rounded-full`}
                    >
                      {domain.categoryLabel}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-primary mb-1 group-hover:text-accent transition-colors">
                    {domain.title}
                  </h3>

                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-2">
                    {domain.summary}
                  </p>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    Explore ML &amp; DL Solution
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>

                <div className={`water-rise-overlay ${domain.waterVariant}`.trim()} />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Services -> Solutions Wave Divider */}
      <WaveDivider
        viewBox="0 0 1440 80"
        height={60}
        layers={[
          {
            path: 'M0,30 C200,70 400,10 600,40 C800,70 1000,15 1200,45 C1350,65 1420,30 1440,40 L1440,80 L0,80 Z',
            fill: 'rgba(255,255,255,0.5)',
            animationClass: 'wave-animate-1',
          },
          {
            path: 'M0,45 C180,10 360,60 540,30 C720,0 900,60 1080,30 C1260,5 1380,50 1440,35 L1440,80 L0,80 Z',
            fill: '#ffffff',
            animationClass: 'wave-animate-3',
          },
        ]}
      />
    </section>
  );
}

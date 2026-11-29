'use client';

import { ArrowRight, Check, FileBarChart2, LayoutDashboard, Workflow } from 'lucide-react';
import { SOLUTION_TIERS, type SolutionTier } from '@/data/siteData';
import { scrollToSection } from '@/utils/scrollToSection';
import { useDomainContext } from './DomainContext';
import Reveal from './Reveal';
import RippleButton from './RippleButton';
import WaveDivider from './WaveDivider';

const TIER_ICON_MAP: Record<SolutionTier['id'], typeof FileBarChart2> = {
  report: FileBarChart2,
  dashboard: LayoutDashboard,
  pipeline: Workflow,
};

export default function Pricing() {
  const { setSelectedSolutionFormat } = useDomainContext();

  const handleSelectTier = (formOptionValue: string) => {
    setSelectedSolutionFormat(formOptionValue);
    scrollToSection('#contact');
  };

  return (
    <section id="pricing" className="relative py-14 pb-20 bg-surface">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-9">
          <span className="inline-block text-accent font-bold text-xs tracking-widest uppercase mb-2">
            Delivery Formats &amp; Pricing
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Solutions Built to <span className="text-accent">Fit Your Scale</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Whether you need a fast diagnostic <strong>Report</strong>, a live{' '}
            <strong>Dashboard</strong>, or an automated production <strong>Pipeline</strong>, pick
            the tier that fits your stage.
          </p>
        </Reveal>

        {/* 3 Delivery Tier Cards */}
        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {SOLUTION_TIERS.map((tier, index) => {
            const Icon = TIER_ICON_MAP[tier.id];
            const isHighlighted = Boolean(tier.highlighted);

            return (
              <Reveal key={tier.id} delayMs={index * 80} className="h-full">
                <div
                  className={`service-card group relative rounded-2xl p-5 sm:p-6 flex flex-col justify-between h-full transition-all duration-500 ${
                    isHighlighted
                      ? 'bg-primary text-white border-2 border-accent shadow-xl shadow-accent/15'
                      : 'bg-white text-gray-800 border border-blue-100 hover:shadow-lg'
                  }`}
                >
                  <div>
                    {/* Top Row: Icon + Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tier.gradient} flex items-center justify-center shadow-sm shrink-0`}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase whitespace-nowrap ${
                          isHighlighted
                            ? 'bg-accent text-white'
                            : 'bg-accent/10 text-accent'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    </div>

                    {/* Title + Price */}
                    <h3
                      className={`text-xl font-extrabold mb-1 ${
                        isHighlighted ? 'text-white' : 'text-primary'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <div
                      className={`mb-3.5 pb-3 border-b ${
                        isHighlighted ? 'border-white/15' : 'border-blue-100'
                      }`}
                    >
                      <div
                        className={`text-2xl sm:text-3xl font-black tracking-tight tabular-nums whitespace-nowrap ${
                          isHighlighted ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {tier.price}
                      </div>
                      <p
                        className={`text-xs font-medium mt-0.5 ${
                          isHighlighted ? 'text-blue-200' : 'text-gray-400'
                        }`}
                      >
                        {tier.priceNote}
                      </p>
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                        isHighlighted ? 'text-blue-100' : 'text-gray-500'
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-5">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-xs sm:text-sm">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-accent" />
                          <span className={isHighlighted ? 'text-blue-50' : 'text-gray-600'}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <RippleButton
                    type="button"
                    onClick={() => handleSelectTier(tier.formOptionValue)}
                    className={`w-full py-2.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-accent text-white hover:bg-accent-dark shadow-md shadow-accent/30'
                        : 'bg-surface text-primary border border-blue-200 hover:bg-accent hover:text-white hover:border-accent'
                    }`}
                  >
                    <span>Select {tier.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </RippleButton>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Pricing -> Contact Wave Divider */}
      <WaveDivider
        viewBox="0 0 1440 100"
        height={70}
        layers={[
          {
            path: 'M0,50 C240,10 480,80 720,40 C960,0 1200,70 1440,40 L1440,100 L0,100 Z',
            fill: 'rgba(30,58,95,0.4)',
            animationClass: 'wave-animate-3',
          },
          {
            path: 'M0,60 C180,20 360,80 540,40 C720,10 900,70 1080,35 C1260,10 1380,50 1440,30 L1440,100 L0,100 Z',
            fill: 'rgba(30,58,95,0.7)',
            animationClass: 'wave-animate-1',
          },
          {
            path: 'M0,40 C320,80 640,15 960,50 C1120,65 1300,20 1440,45 L1440,100 L0,100 Z',
            fill: '#1e3a5f',
            animationClass: 'wave-animate-2',
          },
        ]}
      />
    </section>
  );
}


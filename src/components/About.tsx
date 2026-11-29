import { Bot, Search, ShieldCheck, TrendingUp } from 'lucide-react';
import { VALUE_PROPS, type ValueProp } from '@/data/siteData';
import Reveal from './Reveal';
import WaveDivider from './WaveDivider';

const VALUE_ICON_MAP: Record<ValueProp['icon'], typeof Search> = {
  search: Search,
  bot: Bot,
  chart: TrendingUp,
  shield: ShieldCheck,
};

export default function About() {
  return (
    <section id="about" className="relative py-14 pb-20 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-accent font-bold text-xs tracking-widest uppercase mb-2">
            Who We Are
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary mb-3">
            A Parent Company for the <span className="text-accent">Future</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Waterfalls is a visionary parent company nurturing the next generation of innovative
            businesses — delivering ML and Deep Learning solutions as a service so organizations
            make smarter decisions and scale faster.
          </p>
        </Reveal>

        {/* Value Proposition Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUE_PROPS.map((item, index) => {
            const Icon = VALUE_ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delayMs={index * 80} className="h-full">
                <div className="feature-card group bg-surface rounded-2xl p-5 text-center border border-blue-100 hover:border-accent/40 h-full">
                  <div className="w-11 h-11 mx-auto mb-3.5 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-500 relative z-10">
                    <Icon className="w-5 h-5 text-accent group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-primary mb-1.5 relative z-10">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed relative z-10">
                    {item.description}
                  </p>
                  <div className="water-rise-overlay" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* About -> Services Wave Divider */}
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


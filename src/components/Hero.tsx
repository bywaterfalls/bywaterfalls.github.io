'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Lightbulb, Waves } from 'lucide-react';
import { HERO_STATS } from '@/data/siteData';
import { scrollToSection } from '@/utils/scrollToSection';
import RippleButton from './RippleButton';
import WaveDivider from './WaveDivider';

interface ParticleStyle {
  id: number;
  kind: 'drop' | 'bubble';
  size: number;
  left: number;
  duration: number;
  delay: number;
}

export default function Hero() {
  const [particles, setParticles] = useState<ParticleStyle[]>([]);

  useEffect(() => {
    const generated: ParticleStyle[] = Array.from({ length: 35 }, (_, index) => ({
      id: index,
      kind: Math.random() > 0.4 ? 'drop' : 'bubble',
      size: Math.random() * 8 + 3,
      left: Math.random() * 100,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 15,
    }));
    setParticles(generated);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden py-16 pb-24"
    >
      {/* Animated Water Gradient Background */}
      <div className="hero-bg absolute inset-0" />
      {/* Water Caustic Light Overlay */}
      <div className="water-caustic absolute inset-0" aria-hidden="true" />
      {/* Floating Water Drops */}
      <div className="particles absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className={`particle ${particle.kind}`}
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              bottom: '-20px',
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-accent-light text-sm font-medium mb-8 border border-white/10">
            <Waves className="w-4 h-4 text-accent" />
            Powering the Future of Business Intelligence
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Empowering Businesses
            <br />
            with <span className="water-gradient-text">Intelligent Solutions</span>
          </h1>

          <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed">
            Waterfalls leverages cutting-edge{' '}
            <strong className="text-white">Machine Learning</strong> and{' '}
            <strong className="text-white">Deep Learning</strong> to transform your business data
            into actionable insights, automated workflows, and competitive advantages.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <RippleButton
              href="#contact"
              className="group px-8 py-4 bg-accent text-white font-bold text-lg rounded-full hover:bg-accent-dark transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 flex items-center gap-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </RippleButton>
            <RippleButton
              href="#solutions"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold text-lg rounded-full border-2 border-white/30 hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
            >
              <Lightbulb className="w-5 h-5" />
              <span>Our Solutions</span>
            </RippleButton>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="stat-card bg-white/10 backdrop-blur-sm rounded-xl p-3.5 sm:p-4 border border-white/10"
            >
              <div className="text-2xl font-black text-accent">{stat.value}</div>
              <div className="text-blue-200 text-xs sm:text-sm mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 animate-bounce z-10 hidden sm:block">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#about');
          }}
          aria-label="Scroll to About section"
          className="text-white/60 hover:text-accent transition-colors"
        >
          <ChevronDown className="w-7 h-7" />
        </a>
      </div>

      {/* Hero -> About Wave Divider */}
      <WaveDivider
        viewBox="0 0 1440 100"
        height={80}
        className="z-10"
        layers={[
          {
            path: 'M0,60 C180,100 360,20 540,50 C720,80 900,10 1080,50 C1260,90 1380,30 1440,60 L1440,100 L0,100 Z',
            fill: 'rgba(255,255,255,0.3)',
            animationClass: 'wave-animate-1',
          },
          {
            path: 'M0,40 C200,80 400,10 600,50 C800,90 1000,20 1200,55 C1350,75 1420,40 1440,50 L1440,100 L0,100 Z',
            fill: 'rgba(255,255,255,0.5)',
            animationClass: 'wave-animate-2',
          },
          {
            path: 'M0,50 C160,90 320,30 480,60 C640,90 800,30 960,55 C1120,80 1280,25 1440,50 L1440,100 L0,100 Z',
            fill: '#ffffff',
            animationClass: 'wave-animate-3',
          },
        ]}
      />
    </section>
  );
}


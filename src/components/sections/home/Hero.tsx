'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Play, TrendingUp, Users, Shield, Zap } from 'lucide-react';

interface HeroConfig {
  headline: string;
  subheadline: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta: string;
  secondaryCtaHref: string;
  trustBadgeText: string;
  trustBadgeCount: string;
  features: Array<{
    icon: string;
    text: string;
  }>;
}

const defaultConfig: HeroConfig = {
  headline: 'Turn Your Data Into Decisions',
  subheadline:
    'AI-powered business intelligence platform that transforms complex data into actionable insights. Make smarter decisions faster with automated analytics and real-time dashboards.',
  primaryCta: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCta: 'Watch Demo',
  secondaryCtaHref: '/demo',
  trustBadgeText: 'companies trust us',
  trustBadgeCount: '10K+',
  features: [
    { icon: 'trending-up', text: 'Real-time Analytics' },
    { icon: 'users', text: 'Team Collaboration' },
    { icon: 'shield', text: 'Enterprise Security' },
    { icon: 'zap', text: 'AI-Powered Insights' },
  ],
};

export default function Hero({ config = defaultConfig }: { config?: HeroConfig }) {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'trending-up':
        return <TrendingUp className="w-5 h-5" />;
      case 'users':
        return <Users className="w-5 h-5" />;
      case 'shield':
        return <Shield className="w-5 h-5" />;
      case 'zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <TrendingUp className="w-5 h-5" />;
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(var(--color-primary), 0.1), transparent 40%)`,
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/20 rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent/30 rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary/10 rounded-full animate-pulse delay-500" />
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-accent/20 rounded-full animate-pulse delay-700" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Trust Badge */}
        <div
          className={`mb-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <Badge
            variant="secondary"
            className="px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
          >
            <span data-editable="trustBadgeCount">{config.trustBadgeCount}</span>{' '}
            <span data-editable="trustBadgeText">{config.trustBadgeText}</span>
          </Badge>
        </div>

        {/* Main Headline */}
        <div
          className={`mb-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight">
            <span
              data-editable="headline"
              className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent"
            >
              {config.headline}
            </span>
          </h1>
        </div>

        {/* Subheadline */}
        <div
          className={`mb-10 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            <span data-editable="subheadline">{config.subheadline}</span>
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`mb-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="px-8 py-4 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              onClick={() => navigate(config.primaryCtaHref)}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              <span data-editable="primaryCta">{config.primaryCta}</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg font-semibold border-2 border-primary/20 text-foreground hover:bg-primary/5 hover:border-primary/40 transform hover:scale-105 transition-all duration-200"
              onClick={() => navigate(config.secondaryCtaHref)}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <Play className="w-5 h-5 mr-2" />
              <span data-editable="secondaryCta">{config.secondaryCta}</span>
            </Button>
          </div>
        </div>

        {/* Feature Highlights */}
        <div
          className={`transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {config.features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 hover:border-border transition-all duration-300 group"
              >
                <div className="mb-3 p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  {getIcon(feature.icon)}
                </div>
                <span
                  className="text-sm font-medium text-foreground text-center"
                  data-editable={`feature${index}Text`}
                >
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <div className="flex flex-col items-center">
            <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-muted-foreground/50 rounded-full mt-2 animate-bounce" />
            </div>
            <span className="text-xs text-muted-foreground mt-2">Scroll to explore</span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border border-primary/10 rounded-full" />
        <div className="absolute bottom-20 right-10 w-32 h-32 border border-accent/10 rounded-full" />
        <div className="absolute top-1/2 left-0 w-16 h-16 border border-primary/5 rounded-full -translate-x-1/2" />
        <div className="absolute top-1/3 right-0 w-24 h-24 border border-accent/5 rounded-full translate-x-1/2" />
      </div>
    </section>
  );
}

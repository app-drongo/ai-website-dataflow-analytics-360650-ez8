'use client';

import React, { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Brain, FileText, Users, PieChart, Shield } from 'lucide-react';

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  badge?: string;
}

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const features: Feature[] = [
    {
      icon: BarChart3,
      title: 'Real-time Analytics Dashboard',
      description:
        'Monitor your business metrics in real-time with customizable dashboards. Get instant insights into your performance with live data updates and interactive visualizations.',
      badge: 'Live Data',
    },
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description:
        'Let artificial intelligence discover hidden patterns in your data automatically. Our advanced algorithms identify trends, anomalies, and opportunities you might miss.',
      badge: 'AI-Driven',
    },
    {
      icon: FileText,
      title: 'Custom Report Builder',
      description:
        'Create professional reports with our drag-and-drop builder in minutes. Choose from dozens of templates or build completely custom reports tailored to your needs.',
      badge: 'No-Code',
    },
    {
      icon: Users,
      title: 'Team Collaboration Tools',
      description:
        'Share insights and collaborate seamlessly with your team members. Comment on reports, share dashboards, and work together to make data-driven decisions.',
      badge: 'Team Ready',
    },
    {
      icon: PieChart,
      title: 'Advanced Data Visualization',
      description:
        'Transform complex data into beautiful, interactive charts and graphs. Choose from 50+ visualization types to tell your data story effectively.',
      badge: '50+ Charts',
    },
    {
      icon: Shield,
      title: 'Secure Data Integration',
      description:
        'Connect to 100+ data sources with enterprise-grade security and encryption. Your data stays protected with SOC 2 compliance and advanced security measures.',
      badge: 'SOC 2',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    // Observe section title
    if (sectionRef.current) {
      const titleElement = sectionRef.current.querySelector('[data-animate="title"]');
      if (titleElement) observer.observe(titleElement);
    }

    // Observe feature cards with staggered delay
    cardsRef.current.forEach((card, index) => {
      if (card) {
        card.style.animationDelay = `${index * 100}ms`;
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-background relative overflow-hidden"
      id="features"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl transform -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 opacity-0 translate-y-8" data-animate="title">
          <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm font-medium">
            <span data-editable="badge">Platform Features</span>
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Everything You Need to Make</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <span data-editable="titleHighlight">Data-Driven Decisions</span>
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Powerful tools and intelligent insights to transform your raw data into actionable
              business intelligence. Everything you need to stay ahead of the competition.
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card
                key={index}
                ref={el => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="group relative bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 opacity-0 translate-y-8 overflow-hidden"
              >
                {/* Card background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <CardContent className="p-8 relative z-10">
                  {/* Icon and Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="relative">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <IconComponent className="w-7 h-7 text-primary group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      {/* Glow effect */}
                      <div className="absolute inset-0 w-14 h-14 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                    </div>
                    {feature.badge && (
                      <Badge
                        variant="outline"
                        className="text-xs font-medium border-primary/20 text-primary bg-primary/5"
                      >
                        {feature.badge}
                      </Badge>
                    )}
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                      <span data-editable={`feature${index + 1}Description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16 opacity-0 translate-y-8" data-animate="cta">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              <span data-editable="ctaTitle">Ready to unlock your data's potential?</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              <span data-editable="ctaDescription">
                Join thousands of businesses already using DataFlow Analytics to make smarter,
                faster decisions with their data.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge variant="secondary" className="px-4 py-2">
                <span data-editable="ctaBadge">✨ 14-day free trial</span>
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-primary/20 text-primary">
                <span data-editable="ctaBadge2">🚀 No setup required</span>
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(2rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

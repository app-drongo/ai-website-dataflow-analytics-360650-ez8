'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import {
  Database,
  Brain,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Zap,
  Users,
  Shield,
} from 'lucide-react';

interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  color: string;
}

export default function Process() {
  const navigate = useSmartNavigation();
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const processSteps: ProcessStep[] = [
    {
      id: 1,
      title: 'Connect Your Data Sources',
      description:
        'Seamlessly integrate with 100+ data sources including databases, cloud services, and APIs. Our secure connectors ensure your data flows safely into DataFlow Analytics.',
      icon: <Database className="w-8 h-8" />,
      features: [
        '100+ pre-built connectors',
        'Real-time data sync',
        'Enterprise-grade security',
        'No coding required',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Let AI Analyze Your Data',
      description:
        'Our advanced AI engine automatically processes your data, identifies patterns, anomalies, and trends. Machine learning algorithms work 24/7 to uncover hidden insights.',
      icon: <Brain className="w-8 h-8" />,
      features: [
        'Automated pattern recognition',
        'Anomaly detection',
        'Predictive analytics',
        'Natural language queries',
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Get Actionable Insights',
      description:
        'Receive clear, actionable recommendations through beautiful dashboards and automated reports. Make data-driven decisions with confidence and speed.',
      icon: <BarChart3 className="w-8 h-8" />,
      features: [
        'Interactive dashboards',
        'Automated reporting',
        'Custom alerts',
        'Team collaboration',
      ],
      color: 'from-green-500 to-emerald-500',
    },
  ];

  useEffect(() => {
    const observers = stepRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setVisibleSteps(prev => [...new Set([...prev, index])]);
            }
          });
        },
        { threshold: 0.2, rootMargin: '50px' }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <span data-editable="badge">How It Works</span>
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Get Started in 3 Simple Steps</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Transform your raw data into powerful business insights with our streamlined process.
              No technical expertise required – just connect, analyze, and act.
            </span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="max-w-6xl mx-auto">
          {processSteps.map((step, index) => (
            <div
              key={step.id}
              ref={el => (stepRefs.current[index] = el)}
              className={`relative mb-16 last:mb-0 transition-all duration-1000 ${
                visibleSteps.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Connection Line */}
              {index < processSteps.length - 1 && (
                <div className="absolute left-1/2 top-full w-px h-16 bg-gradient-to-b from-border to-transparent transform -translate-x-1/2 z-0 hidden md:block" />
              )}

              <div
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
                }`}
              >
                {/* Content Side */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} p-4 text-white shadow-lg`}
                    >
                      {step.icon}
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="text-lg px-3 py-1">
                        <span data-editable={`step${step.id}Number`}>Step {step.id}</span>
                      </Badge>
                      {index < processSteps.length - 1 && (
                        <ArrowRight className="w-5 h-5 text-muted-foreground hidden md:block" />
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                      <span data-editable={`step${step.id}Title`}>{step.title}</span>
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                      <span data-editable={`step${step.id}Description`}>{step.description}</span>
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-foreground">
                          <span data-editable={`step${step.id}Feature${featureIndex + 1}`}>
                            {feature}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Side */}
                <div className={`${index % 2 === 1 ? 'md:col-start-1' : ''}`}>
                  <Card className="relative overflow-hidden border-0 shadow-2xl bg-card/50 backdrop-blur-sm">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-10`}
                    />
                    <CardContent className="p-8 relative z-10">
                      <div className="aspect-square bg-gradient-to-br from-background to-muted rounded-2xl p-8 flex items-center justify-center">
                        <div
                          className={`w-24 h-24 rounded-full bg-gradient-to-br ${step.color} p-6 text-white shadow-xl`}
                        >
                          {React.cloneElement(step.icon as React.ReactElement, {
                            className: 'w-12 h-12',
                          })}
                        </div>
                      </div>

                      {/* Process Indicators */}
                      <div className="mt-6 flex justify-center gap-2">
                        {processSteps.map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                              i <= index ? 'bg-primary' : 'bg-muted'
                            }`}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center">
          <Card className="max-w-4xl mx-auto border-0 shadow-xl bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Zap className="w-8 h-8 text-primary" />
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  <span data-editable="ctaTitle">Ready to Get Started?</span>
                </h3>
              </div>

              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                <span data-editable="ctaDescription">
                  Join thousands of businesses already using DataFlow Analytics to make smarter,
                  data-driven decisions. Start your free trial today.
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  className="px-8 py-3 text-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 group"
                  onClick={() => navigate('/signup')}
                  data-editable-href="primaryCta"
                  data-href="/signup"
                >
                  <span data-editable="primaryCtaText">Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span data-editable="benefit1">14-day free trial</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    <span data-editable="benefit2">No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span data-editable="benefit3">Setup in minutes</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

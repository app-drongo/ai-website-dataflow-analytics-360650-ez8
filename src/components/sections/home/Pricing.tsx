'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Shield, Users, BarChart3, Database, Headphones } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  popular: boolean;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

export default function Pricing() {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('pricing-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const pricingTiers: PricingTier[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for small teams getting started with data analytics',
      popular: false,
      features: [
        'Up to 5 data sources',
        'Basic dashboard templates',
        'Standard reporting',
        'Email support',
        '1GB data storage',
        'Basic AI insights',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup?plan=starter',
    },
    {
      id: 'professional',
      name: 'Professional',
      price: '$99',
      period: '/month',
      description: 'Ideal for growing businesses that need advanced analytics',
      popular: true,
      features: [
        'Unlimited data sources',
        'Custom dashboard builder',
        'Advanced reporting & exports',
        'Priority support',
        '50GB data storage',
        'Advanced AI insights',
        'Team collaboration tools',
        'API access',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup?plan=professional',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large organizations with complex data needs',
      popular: false,
      features: [
        'Unlimited everything',
        'White-label solutions',
        'Custom integrations',
        'Dedicated account manager',
        'Unlimited data storage',
        'Custom AI models',
        'Advanced security features',
        'SLA guarantees',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact-sales',
    },
  ];

  return (
    <section id="pricing-section" className="relative py-24 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Star className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              <span data-editable="badgeText">Transparent Pricing</span>
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span
              data-editable="title"
              className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
            >
              Choose Your Plan
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Start with our free trial and scale as you grow. All plans include our core analytics
              features with no hidden fees.
            </span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className="text-sm text-muted-foreground">Monthly</span>
            <div className="relative">
              <input type="checkbox" id="billing-toggle" className="sr-only" />
              <label htmlFor="billing-toggle" className="flex items-center cursor-pointer">
                <div className="relative w-12 h-6 bg-muted rounded-full transition-colors duration-200">
                  <div className="absolute top-1 left-1 w-4 h-4 bg-background rounded-full shadow-sm transition-transform duration-200" />
                </div>
              </label>
            </div>
            <span className="text-sm text-muted-foreground">
              Annual
              <Badge variant="secondary" className="ml-2">
                Save 20%
              </Badge>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {pricingTiers.map((tier, index) => (
            <Card
              key={tier.id}
              className={`relative transition-all duration-700 hover:shadow-2xl group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${
                tier.popular
                  ? 'border-primary shadow-lg scale-105 bg-gradient-to-br from-card to-primary/5'
                  : 'border-border hover:border-primary/50'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setHoveredTier(tier.id)}
              onMouseLeave={() => setHoveredTier(null)}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1 shadow-lg">
                    <Zap className="w-3 h-3 mr-1" />
                    <span data-editable="popularBadge">Most Popular</span>
                  </Badge>
                </div>
              )}

              {/* Hover Glow Effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur-xl transition-opacity duration-300 ${
                  hoveredTier === tier.id ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <CardHeader className="relative text-center pb-8">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold mb-2">
                    <span data-editable={`${tier.id}Name`}>{tier.name}</span>
                  </h3>
                  <p className="text-muted-foreground">
                    <span data-editable={`${tier.id}Description`}>{tier.description}</span>
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-foreground">
                      <span data-editable={`${tier.id}Price`}>{tier.price}</span>
                    </span>
                    <span className="text-muted-foreground">
                      <span data-editable={`${tier.id}Period`}>{tier.period}</span>
                    </span>
                  </div>
                </div>

                <Button
                  onClick={() => navigate(tier.ctaHref)}
                  data-editable-href={`${tier.id}CtaHref`}
                  data-href={tier.ctaHref}
                  variant={tier.popular ? 'default' : 'outline'}
                  size="lg"
                  className={`w-full transition-all duration-300 ${
                    tier.popular
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl'
                      : 'hover:bg-primary hover:text-primary-foreground hover:border-primary'
                  }`}
                >
                  <span data-editable={`${tier.id}CtaText`}>{tier.ctaText}</span>
                </Button>
              </CardHeader>

              <CardContent className="relative">
                <div className="space-y-4">
                  <div className="text-sm font-medium text-muted-foreground mb-4">
                    <span data-editable="featuresLabel">Everything included:</span>
                  </div>

                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          <span data-editable={`${tier.id}Feature${featureIndex}`}>{feature}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Comparison */}
        <div
          className={`bg-card border border-border rounded-2xl p-8 mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">
              <span data-editable="comparisonTitle">Why Choose DataFlow Analytics?</span>
            </h3>
            <p className="text-muted-foreground">
              <span data-editable="comparisonSubtitle">
                All plans include these powerful features to help you make data-driven decisions
              </span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BarChart3,
                title: 'Real-time Analytics',
                description: 'Live data updates and monitoring',
              },
              {
                icon: Database,
                title: 'Secure Integration',
                description: 'Enterprise-grade data security',
              },
              {
                icon: Users,
                title: 'Team Collaboration',
                description: 'Share insights across teams',
              },
              {
                icon: Headphones,
                title: '24/7 Support',
                description: 'Expert help when you need it',
              },
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">
                  <span data-editable={`comparisonFeature${index}Title`}>{feature.title}</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  <span data-editable={`comparisonFeature${index}Description`}>
                    {feature.description}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 border border-primary/20">
            <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">
              <span data-editable="bottomCtaTitle">Start Your Free 14-Day Trial</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              <span data-editable="bottomCtaDescription">
                No credit card required. Cancel anytime. Experience the full power of DataFlow
                Analytics with all features unlocked.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() => navigate('/signup')}
                data-editable-href="bottomCtaPrimaryHref"
                data-href="/signup"
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span data-editable="bottomCtaPrimaryText">Try Free for 14 Days</span>
              </Button>
              <Button
                onClick={() => navigate('/demo')}
                data-editable-href="bottomCtaSecondaryHref"
                data-href="/demo"
                variant="outline"
                size="lg"
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <span data-editable="bottomCtaSecondaryText">Watch Demo</span>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              <span data-editable="bottomCtaNote">
                Join 10,000+ companies already using DataFlow Analytics
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

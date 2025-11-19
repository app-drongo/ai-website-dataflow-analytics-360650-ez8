'use client';

import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageCircle,
  Shield,
  Clock,
  CreditCard,
  Users,
  Database,
  Headphones,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: React.ReactNode;
}

export default function Faq() {
  const navigate = useSmartNavigation();
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('faq-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const faqData: FAQItem[] = [
    {
      id: 'trial',
      question: 'How does the free trial work?',
      answer:
        'Our 14-day free trial gives you full access to all Professional plan features. No credit card required to start. You can explore all dashboards, connect your data sources, and experience the full power of our AI analytics. If you decide to continue after the trial, simply choose a plan that fits your needs.',
      category: 'trial',
      icon: <Clock className="w-5 h-5" />,
    },
    {
      id: 'cancel',
      question: 'Can I cancel anytime?',
      answer:
        "Yes, absolutely! You can cancel your subscription at any time with no cancellation fees or penalties. Your account will remain active until the end of your current billing period, and you'll retain access to all your data and reports. You can also pause your subscription for up to 3 months if needed.",
      category: 'billing',
      icon: <CreditCard className="w-5 h-5" />,
    },
    {
      id: 'data-sources',
      question: 'What data sources do you support?',
      answer:
        'DataFlow Analytics integrates with 200+ data sources including Google Analytics, Salesforce, HubSpot, MySQL, PostgreSQL, MongoDB, Excel, CSV files, and all major cloud platforms (AWS, Azure, GCP). We also offer custom API integrations and can work with your team to connect proprietary systems.',
      category: 'integration',
      icon: <Database className="w-5 h-5" />,
    },
    {
      id: 'security',
      question: 'Is my data secure?',
      answer:
        'Security is our top priority. We use enterprise-grade encryption (AES-256), SOC 2 Type II compliance, and GDPR compliance. Your data is stored in secure, geo-redundant data centers with 99.9% uptime. We never share or sell your data, and you maintain complete ownership and control over your information.',
      category: 'security',
      icon: <Shield className="w-5 h-5" />,
    },
    {
      id: 'support',
      question: 'Do you offer customer support?',
      answer:
        'Yes! We provide 24/7 customer support via chat, email, and phone. All plans include access to our knowledge base, video tutorials, and community forum. Professional and Enterprise plans get priority support with dedicated account managers and onboarding assistance.',
      category: 'support',
      icon: <Headphones className="w-5 h-5" />,
    },
    {
      id: 'upgrade',
      question: 'Can I upgrade or downgrade my plan?',
      answer:
        'You can change your plan at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the end of your current billing cycle. All your data, dashboards, and configurations are preserved when changing plans, though some advanced features may become unavailable on lower tiers.',
      category: 'billing',
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: 'team-collaboration',
      question: 'How does team collaboration work?',
      answer:
        'DataFlow supports unlimited team members on Professional and Enterprise plans. You can set role-based permissions, share dashboards, create collaborative workspaces, and leave comments on reports. Team members can receive automated alerts and scheduled reports via email or Slack.',
      category: 'features',
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: 'data-refresh',
      question: 'How often is my data updated?',
      answer:
        'Data refresh frequency depends on your plan and data source. Real-time sources update continuously, while others sync every 15 minutes (Professional) or 5 minutes (Enterprise). You can also trigger manual refreshes anytime or set custom schedules for specific data sources.',
      category: 'features',
      icon: <Database className="w-5 h-5" />,
    },
  ];

  const categories = [
    { id: 'all', label: 'All Questions', count: faqData.length },
    {
      id: 'trial',
      label: 'Free Trial',
      count: faqData.filter(item => item.category === 'trial').length,
    },
    {
      id: 'billing',
      label: 'Billing',
      count: faqData.filter(item => item.category === 'billing').length,
    },
    {
      id: 'integration',
      label: 'Integration',
      count: faqData.filter(item => item.category === 'integration').length,
    },
    {
      id: 'security',
      label: 'Security',
      count: faqData.filter(item => item.category === 'security').length,
    },
    {
      id: 'support',
      label: 'Support',
      count: faqData.filter(item => item.category === 'support').length,
    },
    {
      id: 'features',
      label: 'Features',
      count: faqData.filter(item => item.category === 'features').length,
    },
  ];

  const filteredFAQs =
    activeCategory === 'all' ? faqData : faqData.filter(item => item.category === activeCategory);

  const toggleItem = (id: string) => {
    setOpenItems(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]));
  };

  const openAll = () => {
    setOpenItems(filteredFAQs.map(item => item.id));
  };

  const closeAll = () => {
    setOpenItems([]);
  };

  return (
    <section id="faq-section" className="relative py-24 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center mb-6">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Frequently Asked Questions</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">
              Find answers to common questions about DataFlow Analytics. Can't find what you're
              looking for? Our support team is here to help.
            </span>
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <span data-editable={`category-${category.id}`}>{category.label}</span>
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={openAll}
              className="hover:bg-accent hover:text-accent-foreground"
            >
              Expand All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={closeAll}
              className="hover:bg-accent hover:text-accent-foreground"
            >
              Collapse All
            </Button>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <Card
                key={faq.id}
                className={`group transition-all duration-700 hover:shadow-xl border-border/50 hover:border-primary/20 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full p-6 text-left transition-all duration-300 hover:bg-accent/50 rounded-lg"
                    aria-expanded={openItems.includes(faq.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                          {faq.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                          <span data-editable={`question-${faq.id}`}>{faq.question}</span>
                        </h3>
                      </div>
                      <div className="ml-4 p-2 rounded-full bg-muted group-hover:bg-primary/10 transition-all duration-300">
                        {openItems.includes(faq.id) ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                        )}
                      </div>
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openItems.includes(faq.id) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6">
                      <div className="pl-14">
                        <div className="h-px bg-border mb-4" />
                        <p className="text-muted-foreground leading-relaxed">
                          <span data-editable={`answer-${faq.id}`}>{faq.answer}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8">
              <div className="flex items-center justify-center mb-4">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-4">
                <span data-editable="cta-title">Still have questions?</span>
              </h3>

              <p className="text-muted-foreground mb-6">
                <span data-editable="cta-subtitle">
                  Our support team is available 24/7 to help you get the most out of DataFlow
                  Analytics.
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate('/contact')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
                  data-editable-href="contact-href"
                  data-href="/contact"
                >
                  <span data-editable="contact-button">Contact Support</span>
                </Button>

                <Button
                  variant="outline"
                  onClick={() => navigate('/help')}
                  className="border-primary/20 hover:bg-primary/5 hover:border-primary/40"
                  data-editable-href="help-href"
                  data-href="/help"
                >
                  <span data-editable="help-button">Browse Help Center</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

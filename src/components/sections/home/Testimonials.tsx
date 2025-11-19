'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  featured?: boolean;
}

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'VP of Operations',
      company: 'TechFlow Solutions',
      content:
        'DataFlow Analytics transformed how we make decisions. The AI insights helped us identify bottlenecks we never knew existed, increasing our operational efficiency by 40% in just 3 months.',
      rating: 5,
      image: '/api/placeholder/80/80',
      featured: true,
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      title: 'Data Director',
      company: 'GrowthLab Inc',
      content:
        'The real-time dashboard is incredible. We can now spot trends as they happen and pivot our strategy instantly. Our revenue has grown 60% since implementing DataFlow.',
      rating: 5,
      image: '/api/placeholder/80/80',
    },
    {
      id: 3,
      name: 'Emily Watson',
      title: 'CEO',
      company: 'InnovateCorp',
      content:
        "Finally, a platform that makes complex data simple. My entire team can now access insights without needing a data science degree. It's been a game-changer for our decision-making process.",
      rating: 5,
      image: '/api/placeholder/80/80',
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'Analytics Manager',
      company: 'ScaleUp Ventures',
      content:
        'The custom report builder saves us hours every week. What used to take our team days to compile now happens automatically. The ROI has been phenomenal.',
      rating: 5,
      image: '/api/placeholder/80/80',
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      title: 'COO',
      company: 'DataDriven Co',
      content:
        'Security was our biggest concern, but DataFlow exceeded all our compliance requirements. The team collaboration features have improved our workflow tremendously.',
      rating: 5,
      image: '/api/placeholder/80/80',
    },
    {
      id: 6,
      name: 'James Wilson',
      title: 'Business Intelligence Lead',
      company: 'FutureMetrics',
      content:
        "The AI-powered insights are incredibly accurate. We've been able to predict market trends and adjust our strategy proactively. Our forecasting accuracy improved by 85%.",
      rating: 5,
      image: '/api/placeholder/80/80',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <span data-editable="badge">Customer Success Stories</span>
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span data-editable="title">Trusted by Industry Leaders</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Join thousands of companies that have transformed their business with DataFlow
              Analytics. See what our customers have to say about their success stories.
            </span>
          </p>
        </div>

        {/* Stats Bar */}
        <div
          className={`flex flex-wrap justify-center gap-8 mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              <span data-editable="stat1">10,000+</span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span data-editable="stat1Label">Happy Customers</span>
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              <span data-editable="stat2">4.9/5</span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span data-editable="stat2Label">Average Rating</span>
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              <span data-editable="stat3">99.9%</span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span data-editable="stat3Label">Uptime</span>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className={`group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                testimonial.featured ? 'ring-2 ring-primary/20' : ''
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                transitionDelay: `${300 + index * 100}ms`,
              }}
            >
              {testimonial.featured && (
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  Featured
                </Badge>
              )}

              <CardContent className="p-6 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary/60" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <blockquote className="text-foreground mb-6 flex-grow leading-relaxed">
                  <span data-editable={`testimonial${testimonial.id}Content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                      onError={e => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = testimonial.name.charAt(0);
                          parent.className += ' text-primary font-semibold';
                        }
                      }}
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonial${testimonial.id}Name`}>
                        {testimonial.name}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonial${testimonial.id}Title`}>
                        {testimonial.title}
                      </span>
                    </div>
                    <div className="text-sm text-primary font-medium">
                      <span data-editable={`testimonial${testimonial.id}Company`}>
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              <span data-editable="ctaTitle">Ready to Join Our Success Stories?</span>
            </h3>
            <p className="text-muted-foreground mb-6 text-lg">
              <span data-editable="ctaSubtitle">
                Start your free trial today and see why thousands of companies trust DataFlow
                Analytics
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors cursor-pointer">
                <span data-editable="ctaPrimary">Start Free Trial</span>
              </div>
              <div className="border border-border px-8 py-3 rounded-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
                <span data-editable="ctaSecondary">View All Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

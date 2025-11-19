'use client';

import React from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';

interface FooterConfig {
  companyName: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    twitter: string;
    linkedin: string;
    github: string;
    facebook: string;
  };
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    buttonText: string;
  };
}

const defaultConfig: FooterConfig = {
  companyName: 'DataFlow Analytics',
  description:
    'AI-powered business intelligence platform that helps companies turn their data into actionable insights.',
  email: 'hello@dataflow.com',
  phone: '+1 (555) 123-4567',
  address: '123 Tech Street, San Francisco, CA 94105',
  socialLinks: {
    twitter: 'https://twitter.com/dataflow',
    linkedin: 'https://linkedin.com/company/dataflow',
    github: 'https://github.com/dataflow',
    facebook: 'https://facebook.com/dataflow',
  },
  newsletter: {
    title: 'Stay Updated',
    description: 'Get the latest insights and updates delivered to your inbox.',
    placeholder: 'Enter your email',
    buttonText: 'Subscribe',
  },
};

export default function Footer({ config = defaultConfig }: { config?: FooterConfig }) {
  const navigate = useSmartNavigation();

  const companyLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Security', href: '/security' },
    { label: 'GDPR', href: '/gdpr' },
  ];

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
  };

  return (
    <footer className="bg-background border-t border-border">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-foreground">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">{config.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">{config.phone}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span data-editable="address">{config.address}</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
                    data-editable-href={`companyLink${index}Href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLink${index}Label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
                    data-editable-href={`legalLink${index}Href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLink${index}Label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              <span data-editable="newsletterTitle">{config.newsletter.title}</span>
            </h4>
            <p className="text-muted-foreground text-sm mb-4">
              <span data-editable="newsletterDescription">{config.newsletter.description}</span>
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="space-y-3"
              data-form-id="691dedaa8445fb84f9e35063"
            >
              <input
                type="email"
                placeholder={config.newsletter.placeholder}
                className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                required
              />
              <Button type="submit" className="w-full">
                <span data-editable="newsletterButtonText">{config.newsletter.buttonText}</span>
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Separator />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()}{' '}
            <span data-editable="copyrightCompanyName">{config.companyName}</span>. All rights
            reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(config.socialLinks.twitter)}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              data-editable-href="twitterHref"
              data-href={config.socialLinks.twitter}
              aria-label="Follow us on Twitter"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
            <button
              onClick={() => navigate(config.socialLinks.linkedin)}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              data-editable-href="linkedinHref"
              data-href={config.socialLinks.linkedin}
              aria-label="Follow us on LinkedIn"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </button>
            <button
              onClick={() => navigate(config.socialLinks.github)}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              data-editable-href="githubHref"
              data-href={config.socialLinks.github}
              aria-label="Follow us on GitHub"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </button>
            <button
              onClick={() => navigate(config.socialLinks.facebook)}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              data-editable-href="facebookHref"
              data-href={config.socialLinks.facebook}
              aria-label="Follow us on Facebook"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="ml-4 p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors duration-200"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

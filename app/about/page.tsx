import React from 'react';
import { Metadata } from 'next';
import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import Card from '@/components/ui/Card';
import Counter from '@/components/ui/Counter';
import CTABanner from '@/components/sections/CTABanner';
import Approach from '@/components/sections/Approach';
import InnerHero from '@/components/sections/InnerHero';
import FeatureGrid, { Feature } from '@/components/sections/FeatureGrid';
import FAQ from '@/components/sections/FAQ';

const aboutFaqs = [
  { question: "What makes Cardinal BPS different from other consulting firms?", answer: "We don't just advise; we execute. Our team acts as an extension of your back office, providing hands-on support to ensure compliance and revenue optimization." },
  { question: "Is your staff trained in compliance and HIPAA regulations?", answer: "Yes, 100% of our operations are HIPAA compliant, and our teams undergo rigorous, ongoing training in post-acute care regulations." }
];

import { organizationSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: "About Cardinal BPS | Healthcare Operations Partner",
  description: "Learn how Cardinal BPS helps PE-backed platforms and healthcare agencies optimize workflows and maintain compliance through expert operational support.",
};

const aboutFeatures: Feature[] = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 28C16 28 5 21 5 13C5 9.68 7.68 7 11 7C12.74 7 14.28 7.8 15.3 9L16 9.8L16.7 9C17.72 7.8 19.26 7 21 7C24.32 7 27 9.68 27 13C27 21 16 28 16 28Z" />
        <path d="M14 15H18" />
        <path d="M16 13V17" />
      </svg>
    ),
    title: "Patient-Centered",
    description: "Maintaining continuity of care during transitions"
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 3L4 8V15C4 22.73 9.33 29.84 16 32C22.67 29.84 28 22.73 28 15V8L16 3Z" />
        <path d="M11 16L14 19L21 12" />
      </svg>
    ),
    title: "Compliance-First",
    description: "HIPAA-conscious, regulation-aware processes"
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 24L12 16L18 22L28 8" />
        <path d="M20 8H28V16" />
      </svg>
    ),
    title: "Scalable",
    description: "Grows with your organization without overhead"
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="10" r="6" />
        <path d="M10 16L8 28L16 24L24 28L22 16" />
      </svg>
    ),
    title: "Expert",
    description: "Deep post-acute industry knowledge"
  }
];

export default function AboutPage() {
  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: "Home", item: "https://cardinalbps.com" },
          { name: "About", item: "https://cardinalbps.com/about" }
        ])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />
      <InnerHero 
        kicker="OUR MISSION"
        title="Your Success Is Our Purpose"
        description="At Cardinal Business Process Solutions, we understand the unique challenges of the home health industry because we work alongside agencies dedicated to delivering compassionate, high-quality patient care. We provide specialized business process solutions that help organizations streamline operations, strengthen compliance, and improve revenue cycle performance."
        primaryCTA={{ label: "Contact Us", href: "/contact" }}
        imageSrc="/images/profile.jpg"
        imageAlt="Healthcare professional"
      />

      {/* 3-Step Approach */}
      <Approach />

      {/* Industry Expertise (Text Section) */}
      <Section background="var(--color-surface)" spacing="lg">
        <Container>
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <span className="text-kicker" style={{ display: 'block', marginBottom: '16px' }}>INDUSTRY EXPERTISE</span>
            <h2 className="text-h2" style={{ color: 'var(--color-text-primary)', marginBottom: '32px' }}>
              Industry Expertise You Can Depend On
            </h2>
            <div className="text-body-lg" style={{ color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <p>
                Navigating the complexities of home health management requires more than generic business solutions—it demands a partner with deep industry insight. At Cardinal BPS, our team brings decades of combined experience working within the post-acute care sector.
              </p>
              <p>
                We understand the intricate regulatory landscape, shifting reimbursement models, and the day-to-day operational hurdles that agencies face. Whether it’s maintaining compliance with Medicare guidelines, optimizing workflows in top EMR platforms like MatrixCare, or scaling back-office operations to meet the demands of rapid growth, we have the specialized knowledge needed to ensure your success.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values Grid */}
      <FeatureGrid 
        title="Our Core Values"
        features={aboutFeatures}
        columns={4}
      />

      {/* Trust Signals */}
      <Section background="var(--color-surface)" spacing="md">
        <Container>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '48px',
            textAlign: 'center'
          }}>
            {/* Prominent HIPAA Badge */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--color-navy)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <span className="text-h4" style={{ color: 'var(--color-text-primary)' }}>100% HIPAA Compliant Operations</span>
            </div>

            {/* Stat Counters Row */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '64px',
              width: '100%'
            }}>
              <Counter value="50+" label="Agencies Supported" />
              <Counter value="15+" label="States Covered" />
              <Counter value="99.5%" label="Compliance Accuracy" />
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <FAQ items={aboutFaqs} />

      {/* CTABanner */}
      <CTABanner 
        headline={<>Ready to Partner with a Healthcare Operations Expert<span className="period">?</span></>}
        description="Let Cardinal BPS handle the operational complexity so you can focus on delivering exceptional patient care."
        primaryCTA={{ label: "Book a Consultation", href: "/contact" }}
        variant="red"
      />
    </>
  );
}

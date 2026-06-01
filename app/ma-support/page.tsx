import React from 'react';
import { Metadata } from 'next';
import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import InnerHero from '@/components/sections/InnerHero';
import InteractiveTimeline from '@/components/sections/InteractiveTimeline';
import FAQ from '@/components/sections/FAQ';
import CTABanner from '@/components/sections/CTABanner';

const maFaqs = [
  { question: "At what stage of the M&A process should we involve Cardinal BPS?", answer: "We recommend engaging us during the pre-acquisition due diligence phase to accurately assess operational risks and prepare a solid integration plan." },
  { question: "Can you help consolidate different billing systems post-acquisition?", answer: "Absolutely. We specialize in standardizing workflows and transitioning acquired agencies into a single, cohesive EMR and billing structure." }
];

import { serviceSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: "Healthcare M&A Operational Support | Cardinal BPS",
  description: "Comprehensive M&A operational support for healthcare consolidators. Pre-acquisition due diligence, EMR consolidation, and long-term optimization.",
};

const results = [
  { text: "Faster operational transitions" },
  { text: "Improved cash flow" },
  { text: "Reduced billing disruptions" },
  { text: "Streamlined intake" },
  { text: "Better staff utilization" },
  { text: "Standardized workflows" }
];

export default function MASupportPage() {
  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: "Home", item: "https://cardinalbps.com" },
          { name: "M&A Support", item: "https://cardinalbps.com/ma-support" }
        ])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(
          "M&A Operational Integration & Support",
          "Comprehensive M&A operational support for healthcare consolidators.",
          "https://cardinalbps.com/ma-support"
        )) }}
      />
      <InnerHero 
        kicker="MERGERS & ACQUISITIONS"
        title="End-to-End M&A Operational Support"
        description="When an agency buys another agency, billing systems and operations often clash. Cardinal BPS manages this transition — from due diligence through long-term optimization."
        primaryCTA={{ label: "Schedule Consultation", href: "/contact" }}
        secondaryCTA={{ label: "See Our Process", href: "#timeline" }}
        imageSrc="/images/merger.jpg"
        imageAlt="Operational Support Strategy"
      />

      {/* Interactive Timeline */}
      <InteractiveTimeline />

      {/* Integration Results (Dark) */}
      <Section background="var(--color-navy-dark)" spacing="lg">
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="text-kicker" style={{ color: 'var(--color-red)', display: 'block', marginBottom: '16px' }}>
              THE RESULTS
            </span>
            <h2 className="text-h2" style={{ color: '#FFFFFF' }}>
              What Successful Integration Looks Like
            </h2>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            {results.map((item, idx) => (
              <div 
                key={idx} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  padding: '24px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div style={{ color: 'var(--color-red)', display: 'flex', alignItems: 'center' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="text-h4" style={{ color: '#FFFFFF' }}>{item.text}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <FAQ items={maFaqs} />

      {/* CTABanner */}
      <CTABanner 
        headline={<>Planning Growth Through Acquisition<span className="period">?</span></>}
        description="Let's discuss how Cardinal BPS can support your operational strategy before, during, and after mergers and acquisitions."
        primaryCTA={{ label: "Book a Consultation", href: "/contact" }}
        variant="red"
      />
    </>
  );
}

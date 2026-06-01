import React from 'react';
import { Metadata } from 'next';
import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import Card from '@/components/ui/Card';
import Tabs from '@/components/ui/Tabs';
import CTABanner from '@/components/sections/CTABanner';
import InnerHero from '@/components/sections/InnerHero';
import FeatureGrid, { Feature } from '@/components/sections/FeatureGrid';
import FAQ from '@/components/sections/FAQ';

import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: "Home Health RCM & M&A Industry Insights | Cardinal BPS",
  description: "Expert guides, checklists, and insights on home health billing, PDGM optimization, and managing operational risks during healthcare acquisitions.",
};

const blogCategories = [
  "All", "RCM", "M&A", "Compliance", "Industry News"
];

const extendedFaqItems = [
  {
    question: "What is PDGM and how does it affect home health billing?",
    answer: "The Patient-Driven Groupings Model (PDGM) shifted home health reimbursement from volume-based to value-based, relying heavily on clinical characteristics and patient data rather than therapy visits. Accurate OASIS coding and primary diagnosis selection are critical under PDGM to ensure appropriate reimbursement."
  },
  {
    question: "How long does it take to credential a new home health agency?",
    answer: "Medicare enrollment and credentialing can take anywhere from 60 to 120 days, depending on the state and the MAC (Medicare Administrative Contractor). Commercial payers can take 90-180 days."
  },
  {
    question: "What is a Notice of Admission (NOA) and when is it required?",
    answer: "A Notice of Admission (NOA) must be submitted to Medicare within 5 calendar days of a patient's start of care. Failure to submit on time results in a daily penalty, meaning the agency will not be paid for days prior to the NOA submission."
  },
  {
    question: "How do mergers and acquisitions impact billing operations?",
    answer: "M&A events often cause disruption due to mismatched EMRs, pending payer contract assignments, and untrained staff. Pre-acquisition due diligence is essential to identify AR risks and ensure uninterrupted cash flow during the transition."
  },
  {
    question: "What is EVV and who is required to use it?",
    answer: "Electronic Visit Verification (EVV) is mandated by the 21st Century Cures Act for all Medicaid personal care services and home health care services. It requires electronic verification of the visit type, individual receiving the service, date, location, and individual providing the service."
  }
];

function BlogPlaceholderGrid() {
  return (
    <div style={{ paddingBottom: '32px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '32px',
        marginBottom: '48px'
      }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
            <div style={{ height: '200px', backgroundColor: 'var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              Image Coming Soon
            </div>
            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-red)', marginBottom: '12px', textTransform: 'uppercase' }}>Industry News</span>
              <h4 className="text-h4" style={{ color: 'var(--color-text-primary)', marginBottom: '12px' }}>Coming Soon</h4>
              <p className="text-body" style={{ color: 'var(--color-text-secondary)', marginBottom: '24px', flex: 1 }}>
                Expert insights and analysis on the latest trends in post-acute care operations.
              </p>
              <span style={{ color: 'var(--color-navy)', fontWeight: 600, fontSize: '14px' }}>Read More →</span>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ textAlign: 'center' }}>
        <p className="text-body-lg" style={{ color: 'var(--color-text-secondary)', marginBottom: '16px' }}>Want to be notified when new resources are available?</p>
        <button className="btn btn-secondary">Subscribe for Updates</button>
      </div>
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: "Home", item: "https://cardinalbps.com" },
          { name: "Resources", item: "https://cardinalbps.com/resources" }
        ])) }}
      />
      <InnerHero 
        kicker="RESOURCES"
        title="Insights & Resources for Healthcare Leaders"
        description="Expert guides, checklists, and insights for home health, hospice, and home care decision-makers."
        imageSrc="/images/healthcare leaders.jpg"
        imageAlt="Healthcare resources"
      />

      {/* Blog Grid Placeholder */}
      <Section background="var(--color-surface)" spacing="lg">
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 className="text-h2" style={{ color: 'var(--color-text-primary)' }}>Featured Articles</h2>
          </div>
          <Tabs 
            tabs={blogCategories.map(cat => ({
              label: cat,
              content: <BlogPlaceholderGrid />
            }))}
          />
        </Container>
      </Section>

      <FAQ items={extendedFaqItems} title="Common Questions" id="faq" />

      {/* CTABanner */}
      <CTABanner 
        headline={<>Ready to Optimize Your Operations<span className="period">?</span></>}
        description="Let Cardinal BPS handle the operational complexity so you can focus on delivering exceptional patient care."
        primaryCTA={{ label: "Book a Consultation", href: "/contact" }}
        variant="red"
      />
    </>
  );
}

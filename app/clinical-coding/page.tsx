import React from 'react';
import { Metadata } from 'next';
import InnerHero from '@/components/sections/InnerHero';
import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import FAQ from '@/components/sections/FAQ';
import CTABanner from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: "Clinical Coding & OASIS | Cardinal BPS",
  description: "Expert Clinical Coding and OASIS review services for home health agencies. Coming soon.",
};

const codingFaqs = [
  { question: "Why is precise OASIS coding important?", answer: "Accurate OASIS coding directly impacts your agency's reimbursement, quality outcomes, and star ratings under PDGM. Minor errors can lead to significant revenue loss or compliance risks." },
  { question: "When will this service be fully available?", answer: "We are currently expanding our clinical team to launch this service later this year. Please contact us to join the early access waitlist." }
];

export default function ClinicalCodingPage() {
  return (
    <>
      <InnerHero 
        kicker="COMING SOON"
        title="Clinical Coding & OASIS Review"
        description="Our expert Clinical Coding and OASIS review services are launching soon. Maximize your PDGM revenue and ensure compliance with our certified coding specialists."
        primaryCTA={{ label: "Join the Waitlist", href: "/contact" }}
        imageSrc="/images/coding.jpg"
        imageAlt="Clinical Coding Professional"
      />

      <Section background="var(--color-bg)" spacing="lg">
        <Container>
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="text-h2" style={{ color: 'var(--color-text-primary)', marginBottom: '24px' }}>Maximizing Clinical Outcomes and Reimbursement</h2>
            <p className="text-body-lg" style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
              We're building a dedicated team of certified coders to help your agency navigate the complexities of OASIS and ICD-10 coding. Our upcoming service will provide thorough reviews, education for your clinicians, and precise coding to ensure you receive the accurate reimbursement your patient care deserves.
            </p>
          </div>
        </Container>
      </Section>

      <FAQ items={codingFaqs} />

      <CTABanner 
        headline={<>Want to Be the First to Know<span className="period">?</span></>}
        description="Contact us today to learn more about our upcoming Clinical Coding and OASIS services and how they can benefit your agency."
        primaryCTA={{ label: "Contact Us", href: "/contact" }}
        variant="red"
      />
    </>
  );
}

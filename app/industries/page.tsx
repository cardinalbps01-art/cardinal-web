import React from 'react';
import { Metadata } from 'next';
import InnerHero from '@/components/sections/InnerHero';
import FeatureGrid, { Feature } from '@/components/sections/FeatureGrid';
import FAQ from '@/components/sections/FAQ';
import CTABanner from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: "Industries We Serve: Home Health, Hospice & Home Care | Cardinal BPS",
  description: "Specialized Revenue Cycle Management and Operational Support for Home Health, Hospice, and Home Care agencies.",
};

const homeHealthFeatures: Feature[] = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
      </svg>
    ),
    title: "PDGM Optimization",
    description: "Navigate the complexities of the Patient-Driven Groupings Model with precise coding and accurate OASIS reviews to maximize your reimbursement.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    title: "NOA Management",
    description: "Ensure timely Notice of Admission submissions to prevent payment penalties and accelerate your cash flow from day one.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
      </svg>
    ),
    title: "Medical Review & ADR Support",
    description: "Expert assistance with Additional Documentation Requests and medical reviews to protect your revenue from audits.",
  }
];

const hospiceFeatures: Feature[] = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
      </svg>
    ),
    title: "NOE & NOTR Tracking",
    description: "Flawless management of Notice of Election and Notice of Termination/Revocation to keep your hospice agency compliant and paid on time.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    ),
    title: "Level of Care Billing",
    description: "Accurate billing for Routine Home Care, Continuous Home Care, Inpatient Respite, and General Inpatient care to capture every earned dollar.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
    title: "Cap Management",
    description: "Proactive monitoring and management of your hospice aggregate cap liability to prevent unexpected Medicare clawbacks.",
  }
];

const homeCareFeatures: Feature[] = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
        <line x1="1" y1="10" x2="23" y2="10"></line>
      </svg>
    ),
    title: "Medicaid & MCO Billing",
    description: "Expert navigation of complex Medicaid Waiver programs, Managed Care Organizations, and state-specific billing requirements.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
    title: "EVV Compliance",
    description: "Ensure full compliance with the 21st Century Cures Act through accurate Electronic Visit Verification data management and claims integration.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    ),
    title: "Authorization Tracking",
    description: "Rigorous monitoring of prior authorizations to ensure services are covered before they are provided, eliminating unbilled shifts.",
  }
];

const industryFaqs = [
  { question: "Do you specialize exclusively in home-based care?", answer: "Yes, our entire focus is on the post-acute space: Home Health, Hospice, and Home Care. This specialized knowledge allows us to deliver superior results compared to generalist RCM firms." },
  { question: "Can you handle a mix of Medicare, Medicaid, and Commercial billing?", answer: "Absolutely. We manage complex payer mixes across all our service lines, ensuring you collect from every available revenue source." }
];

export default function IndustriesPage() {
  return (
    <>
      <InnerHero 
        kicker="INDUSTRIES WE SERVE"
        title="Specialized Expertise for Post-Acute Providers"
        description="Whether you provide Home Health, Hospice, or Non-Medical Home Care, our team understands the unique regulatory and billing challenges of your specific industry."
        primaryCTA={{ label: "Discuss Your Needs", href: "/contact" }}
        imageSrc="/images/homehealth.jpg"
        imageAlt="Healthcare professional"
      />

      <div id="home-health">
        <FeatureGrid 
          title="Home Health"
          description="Navigating PDGM and Medicare audits requires precision. We handle the heavy lifting so your clinical teams can focus on patient care."
          features={homeHealthFeatures}
          columns={3}
          background="var(--color-bg)"
        />
      </div>

      <div id="hospice">
        <FeatureGrid 
          title="Hospice"
          description="Hospice billing demands timely NOE submissions and meticulous level-of-care tracking. We ensure your revenue cycle is as compassionate and reliable as your care."
          features={hospiceFeatures}
          columns={3}
          background="var(--color-surface)"
        />
      </div>

      <div id="home-care">
        <FeatureGrid 
          title="Home Care"
          description="From managing complex Medicaid waivers to ensuring EVV compliance, we streamline your private duty and non-medical home care operations."
          features={homeCareFeatures}
          columns={3}
          background="var(--color-bg)"
        />
      </div>

      <FAQ items={industryFaqs} />

      <CTABanner 
        headline={<>Ready to Optimize Your Agency<span className="period">?</span></>}
        description="Let Cardinal BPS handle your revenue cycle and operational challenges so you can scale your business with confidence."
        primaryCTA={{ label: "Schedule a Consultation", href: "/contact" }}
        variant="red"
      />
    </>
  );
}

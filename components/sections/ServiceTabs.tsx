import React from 'react';
import FeatureGrid, { Feature } from './FeatureGrid';

const servicesFeatures: Feature[] = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
    ),
    title: "Home Health RCM",
    description: "Maximize reimbursement under PDGM with precise coding, fast NOA submissions, and aggressive denial management.",
    bullets: [
      "OASIS Review & Coding",
      "PDGM Optimization",
      "Lower Days to RAP/NOA"
    ],
    link: { label: "Learn more", href: "/contact" }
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
    title: "Home Care RCM",
    description: "Navigate the complexities of Medicaid, EVV, VA, and private pay billing to ensure you get paid for every hour of care.",
    bullets: [
      "Private Duty & Medicaid",
      "EVV Compliance",
      "Optimized Caregiver Billing"
    ],
    link: { label: "Learn more", href: "/contact" }
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
      </svg>
    ),
    title: "Hospice RCM",
    description: "Ensure strict compliance with NOE/NOTR deadlines and accurate level-of-care billing to protect your hospice revenue.",
    bullets: [
      "NOE/NOTR Management",
      "Accurate Level of Care",
      "Reduced Cap Liability"
    ],
    link: { label: "Learn more", href: "/contact" }
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    ),
    title: "Claims & AR",
    description: "Comprehensive back-office revenue cycle management handling everything from claim scrubbing to collections.",
    bullets: [
      "Denial Management",
      "A/R Aging Analysis",
      "Payment Posting"
    ],
    link: { label: "Learn more", href: "/contact" }
  }
];

export default function ServiceTabs() {
  return (
    <FeatureGrid 
      title="Our RCM Expertise"
      description="We provide specialized billing and collections support tailored to your unique care setting."
      features={servicesFeatures}
      columns={4}
    />
  );
}

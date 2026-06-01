import React from 'react';
import FeatureGrid, { Feature } from './FeatureGrid';

const breakdownFeatures: Feature[] = [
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
    title: "Intake & Authorization",
    bullets: [
      "Patient onboarding & demographics",
      "Insurance verification & benefits",
      "Prior authorization tracking",
      "Notice of Election (NOE) processing",
      "Face-to-Face (F2F) review"
    ]
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
    ),
    title: "Clinical & Documentation",
    bullets: [
      "OASIS & HIS review for accuracy",
      "ICD-10 coding & sequencing",
      "Plan of Care (485) tracking",
      "Pre-claim auditing & ADR response",
      "EVV reconciliation (Home Care)"
    ]
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
        <polyline points="17 6 23 6 23 12"></polyline>
      </svg>
    ),
    title: "Performance Management",
    bullets: [
      "Claim scrubbing & submission (837)",
      "Payment posting & bank reconciliation",
      "Denial management & rapid appeals",
      "A/R aging follow-up & recovery",
      "Custom financial & KPI reporting"
    ]
  }
];

export default function RevenueCycleBreakdown() {
  return (
    <FeatureGrid 
      title="End-to-End Revenue Cycle Breakdown"
      features={breakdownFeatures}
      columns={3}
    />
  );
}

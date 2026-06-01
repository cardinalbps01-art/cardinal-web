import React from 'react';
import FeatureGrid, { Feature } from './FeatureGrid';

const phaseFeatures: Feature[] = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    ),
    title: "Phase 1: Due Diligence",
    description: "Operational assessments, workflow reviews, billing analysis, compliance evaluation",
    bullets: [
      "Billing health assessment",
      "Staffing gap analysis",
      "EMR compatibility review",
      "Compliance risk evaluation"
    ]
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
        <line x1="4" y1="12" x2="20" y2="12"></line>
        <line x1="12" y1="4" x2="12" y2="20"></line>
      </svg>
    ),
    title: "Phase 2: Integration",
    description: "System alignment, staffing support, SOP implementation, workflow optimization",
    bullets: [
      "EMR consolidation",
      "Billing workflow alignment",
      "SOP standardization",
      "Staff transition management"
    ]
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
      </svg>
    ),
    title: "Phase 3: Optimization",
    description: "Scalable back-office support, ongoing RCM management, intake optimization",
    bullets: [
      "Continuous RCM management",
      "Performance monitoring & KPIs",
      "Intake optimization",
      "Scalable administrative support"
    ]
  }
];

export default function InteractiveTimeline() {
  return (
    <div id="timeline">
      <FeatureGrid 
        title="The Integration Process"
        description="A structured approach to ensure smooth transitions and sustained performance."
        features={phaseFeatures}
        columns={3}
      />
    </div>
  );
}

"use client";

import React, { useState } from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import { useInView } from '@/hooks/useInView';
import styles from './SolutionOverview.module.css';

const services = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 4L4 12L20 20L36 12L20 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M4 20L20 28L36 20" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M4 28L20 36L36 28" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Revenue Cycle Management",
    desc: "End-to-end RCM built for home health, hospice, and home care. From intake to final payment, we optimize every step so you collect faster and leave nothing on the table.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="12" height="24" rx="2" stroke="currentColor" strokeWidth="2"/>
        <rect x="22" y="8" width="12" height="24" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 16H22" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 20H22" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 24H22" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: "Billing Consolidation",
    desc: "Merge disconnected billing systems into one unified workflow after acquisitions. Eliminate redundancies, reduce errors, and accelerate cash flow across all entities.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="16" r="6" stroke="currentColor" strokeWidth="2"/>
        <circle cx="26" cy="16" r="6" stroke="currentColor" strokeWidth="2"/>
        <path d="M6 34C6 28.477 10.477 24 16 24H24C29.523 24 34 28.477 34 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Intake & Referral Coordination",
    desc: "Streamline patient onboarding with structured intake workflows. Capture referrals faster, verify eligibility upfront, and reduce admission delays.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 20L18 24L26 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Prior Authorization Support",
    desc: "Accelerate payer approvals and prevent costly delays. Our team manages the full authorization lifecycle to keep patients on schedule and claims clean.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 6L24 14H32L26 20L28 28L20 24L12 28L14 20L8 14H16L20 6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Credentialing Assistance",
    desc: "Maintain compliant provider networks across every acquired entity. We handle enrollment, re-credentialing, and payer setup so your clinicians stay billable.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="24" height="28" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 14H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M14 20H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M14 26H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "EMR Workflow Support",
    desc: "Optimize clinical documentation systems for accuracy and compliance. We align EMR workflows post-merger so your teams work smarter, not harder.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 8H32V32H8V8Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 8L20 20L32 8" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 32L16 24" stroke="currentColor" strokeWidth="2"/>
        <path d="M32 32L24 24" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: "SOP Standardization",
    desc: "Align operational processes across locations after mergers. Standardized SOPs reduce training time, improve consistency, and minimize compliance gaps.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="14" r="8" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 36C8 28.268 13.372 22 20 22C26.628 22 32 28.268 32 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M28 10L34 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M34 4V10H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Offshore Administrative Staffing",
    desc: "Scale your back-office with trained, HIPAA-conscious teams at a fraction of the cost. Flexible staffing that grows with your organization.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 30L14 22L20 28L26 18L34 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 10H34V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 34H34" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "AR Recovery & Denials Management",
    desc: "Recoup aged receivables and resolve denied claims with disciplined follow-up workflows. We turn lost revenue into recovered cash flow.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M6 14H34" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 14V34" stroke="currentColor" strokeWidth="2"/>
        <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: "Scheduling & Back Office Support",
    desc: "Reduce administrative overhead with expert back-office operations. From scheduling coordination to data entry, we handle the work that slows your teams down.",
  },
];

export default function SolutionOverview() {
  const { ref, isInView } = useInView({ threshold: 0.05 });
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFlip = (i: number) => {
    setFlippedIndex(prev => prev === i ? null : i);
  };

  return (
    <Section background="var(--color-bg)" spacing="lg">
      <Container>
        <div className={styles.header}>
          <h2 className={styles.headline}>
            Everything You Need to Scale<span className={styles.period}>.</span>
          </h2>
          <p className={styles.description}>
            From revenue recovery to post-merger integration,
            the operational support that helps home-based care agencies grow with confidence.
          </p>
        </div>

        <div className={`${styles.grid} ${isExpanded ? styles.expanded : ''}`} ref={ref}>
          {services.map((svc, i) => (
            <div
              key={i}
              className={`${styles.cardOuter} ${isInView ? styles.animateIn : ''} ${flippedIndex === i ? styles.flipped : ''}`}
              style={{ animationDelay: `${0.06 * i}s` }}
              onClick={() => handleFlip(i)}
              onMouseEnter={() => setFlippedIndex(i)}
              onMouseLeave={() => setFlippedIndex(null)}
            >
              {/* Front face — icon + title */}
              <div className={styles.cardFront}>
                <div className={styles.iconWrapper}>
                  {svc.icon}
                </div>
                <h3 className={styles.cardTitle}>{svc.title}</h3>
              </div>

              {/* Back face (Slide Up Overlay) — title + description */}
              <div className={styles.cardBack}>
                <h3 className={styles.cardBackTitle}>{svc.title}</h3>
                <p className={styles.cardDesc}>{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.seeMoreWrapper}>
          <button 
            className={styles.seeMoreBtn}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Show Less' : 'See All Solutions'}
          </button>
        </div>
      </Container>
    </Section>
  );
}

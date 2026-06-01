"use client";

import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import styles from './ServiceHighlights.module.css';

const processSteps = [
  {
    step: 1,
    title: 'Intake & Revenue Cycle Setup',
    description: 'We begin by streamlining your referral intake, insurance verification, and authorization workflows to build a strong foundation for clean claims and faster reimbursement.',
    bullets: [
      'Referral intake & eligibility verification',
      'Prior authorization management',
      'Insurance & benefits coordination',
    ],
  },
  {
    step: 2,
    title: 'Clinical Documentation & Coding',
    description: 'Accurate coding and compliant documentation are critical to your agency\'s financial health. Our team ensures OASIS accuracy, proper ICD-10 coding, and thorough plan of care audits.',
    bullets: [
      'OASIS review & PDGM optimization',
      'ICD-10 coding validation',
      'Plan of Care compliance audits',
    ],
  },
  {
    step: 3,
    title: 'Claims & Billing Management',
    description: 'From claims scrubbing to submission and reconciliation, we manage the billing cycle end-to-end so your agency gets paid faster with fewer denials.',
    bullets: [
      'Claims scrubbing & submission',
      'Denial prevention & resolution',
      'Payment posting & reconciliation',
    ],
  },
  {
    step: 4,
    title: 'AR Recovery & Financial Optimization',
    description: 'We pursue outstanding revenue aggressively and provide real-time reporting to improve cash flow, reduce aging AR, and strengthen your agency\'s financial stability.',
    bullets: [
      'Aging AR follow-up & collections',
      'Underpayment analysis & recovery',
      'Revenue cycle KPI tracking & analytics',
    ],
  },
  {
    step: 5,
    title: 'Compliance & Operational Scaling',
    description: 'As your organization grows, we help maintain regulatory readiness, standardize workflows, and provide scalable back-office staffing to support sustainable expansion.',
    bullets: [
      'Compliance monitoring & audit support',
      'SOP standardization across locations',
      'Scalable offshore administrative staffing',
    ],
  },
];

export default function ServiceHighlights() {
  return (
    <Section background="var(--color-bg)" spacing="lg">
      <Container>
        <div className={styles.topGrid}>

          {/* Column 1: Kicker */}
          <div className={styles.colKicker}>
            <span className={styles.kickerText}>OUR PROCESS</span>
            <div className={styles.kickerLine}></div>
          </div>

          {/* Column 2: Headline + description + testimonial */}
          <div className={styles.colHeadline}>
            <h2 className={styles.headline}>
              How We Strengthen Your Operations
            </h2>
            <p className={styles.leadParagraph}>
              From intake to revenue recovery, our end-to-end process delivers expertise, compliance, and measurable results across every stage of your revenue cycle.
            </p>

            {/* Testimonial */}
            <div className={styles.testimonial}>
              <div className={styles.testimonialAvatar}>C</div>
              <div className={styles.testimonialContent}>
                <div className={styles.testimonialStars}>★★★★★</div>
                <span className={styles.testimonialText}>&ldquo;Transformed our revenue cycle performance.&rdquo;</span>
              </div>
            </div>
          </div>

          {/* Column 3: Stacking Cards */}
          <div className={styles.colCards}>
            <div className={styles.cardsStack}>
              {processSteps.map((step) => (
                <div key={step.step} className={styles.processCard}>
                  <div className={styles.cardTopLine}></div>
                  <span className={styles.stepLabel}>STEP {step.step}</span>
                  <h3 className={styles.cardTitle}>{step.title}</h3>
                  <p className={styles.cardDescription}>{step.description}</p>
                  <ul className={styles.bulletList}>
                    {step.bullets.map((bullet, idx) => (
                      <li key={idx} className={styles.bulletItem}>
                        <span className={styles.plusIcon}>+</span>
                        <span className={styles.bulletText}>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
}

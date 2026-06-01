"use client";

import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import { useInView } from '@/hooks/useInView';
import styles from './ProblemStatement.module.css';

const problems = [
  "Disconnected billing systems",
  "Staffing shortages",
  "EMR inconsistencies",
  "Delayed reimbursements",
  "Compliance risks",
  "Referral disruption",
  "Intake inefficiencies",
  "Administrative overload"
];

// Simple colored dot icon
const DotIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="8" fill="var(--color-red)" opacity="0.8" />
  </svg>
);

export default function ProblemStatement() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <Section background="var(--color-navy-dark)" spacing="lg">
      <Container className={styles.container}>
        <div className={styles.header}>
          <span className={`text-kicker ${styles.kicker}`}>THE CHALLENGE</span>
          <h2 className={`text-h2 ${styles.headline}`}>Mergers Create Growth — But Also Operational Chaos</h2>
          <p className={`text-body-lg ${styles.bodyText}`}>
            Most healthcare acquisitions struggle with:
          </p>
        </div>

        <div className={styles.grid} ref={ref}>
          {problems.map((problem, i) => (
            <div 
              key={i} 
              className={`${styles.card} ${isInView ? styles.animateCard : ''}`}
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <DotIcon />
              <span className={`text-body ${styles.cardText}`}>{problem}</span>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <p className={`text-body-lg ${styles.closingLine}`}>
            Without a strong operational integration strategy, growth can quickly become expensive and unstable.
          </p>
        </div>
      </Container>
    </Section>
  );
}

"use client";

import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import { useInView } from '@/hooks/useInView';
import styles from './Approach.module.css';

const steps = [
  {
    num: "01",
    title: "Assess",
    desc: "Comprehensive operational and billing review to identify gaps and opportunities."
  },
  {
    num: "02",
    title: "Optimize",
    desc: "Streamline workflows, standardize SOPs, and align systems across locations."
  },
  {
    num: "03",
    title: "Scale",
    desc: "Flexible ongoing support that grows with your organization."
  }
];

export default function Approach() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <Section background="var(--color-bg)" spacing="lg">
      <Container>
        <div className={styles.header}>
          <span className={`text-kicker ${styles.kicker}`}>OUR APPROACH</span>
          <h2 className={`text-h2 ${styles.headline}`}>Strategic Home Health Solutions Built on Insight, Experience, and Care</h2>
          <p className={`text-body-lg ${styles.description}`}>
            Empower your agency with expert guidance, actionable data, and personalized support designed to improve operations, strengthen performance, and enhance the quality of patient care.
          </p>
        </div>

        <div className={styles.stepsContainer} ref={ref}>
          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div 
                className={`${styles.step} ${isInView ? styles.animateIn : ''}`}
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className={`text-stat ${styles.stepNum}`}>{step.num}</div>
                <h3 className={`text-h3 ${styles.stepTitle}`}>{step.title}</h3>
                <p className={`text-body ${styles.stepDesc}`}>{step.desc}</p>
              </div>
              
              {idx < steps.length - 1 && (
                <div className={`${styles.connector} ${isInView ? styles.animateConnector : ''}`} style={{ animationDelay: `${(idx + 1) * 0.15}s` }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </Container>
    </Section>
  );
}

"use client";

import React, { useState } from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import styles from './MATimeline.module.css';

const phases = [
  {
    phase: "Phase 1",
    title: "Pre-Acquisition Due Diligence",
    desc: "Assess billing risks, uncover compliance issues, and evaluate operational readiness before the deal closes."
  },
  {
    phase: "Phase 2",
    title: "Post-Acquisition Integration",
    desc: "Unify EMR systems, standardize SOPs, and consolidate billing processes without disrupting cash flow."
  },
  {
    phase: "Phase 3",
    title: "Long-Term Optimization",
    desc: "Deploy scalable offshore teams, optimize revenue cycles, and establish sustainable operational excellence."
  }
];

export default function MATimeline() {
  const [activeIndex, setActiveIndex] = useState(1); // Middle card active by default

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? phases.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === phases.length - 1 ? 0 : prev + 1));
  };

  return (
    <Section spacing="lg" className={styles.section}>
      <Container>
        <div className={styles.topGrid}>
          {/* Column 1: Kicker */}
          <div className={styles.colKicker}>
            <span className={styles.kickerText}>M&A SUPPORT</span>
            <div className={styles.kickerLine}></div>
          </div>

          {/* Column 2: Headline + Description */}
          <div className={styles.colHeadline}>
            <h2 className={styles.headline}>End-to-End M&A Operational Support</h2>
            <p className={styles.description}>
              When an agency buys another agency, billing systems and operations often clash. Cardinal BPS manages this transition from due diligence through long-term optimization.
            </p>
          </div>

          {/* Column 3: Carousel */}
          <div className={styles.colCards}>
            <div className={styles.carouselContainer}>
              <button className={`${styles.navButton} ${styles.navPrev}`} onClick={handlePrev} aria-label="Previous step">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>

              <div className={styles.cardsTrack}>
                {phases.map((item, index) => {
                  // Determine card position classes
                  let positionClass = '';
                  if (index === activeIndex) {
                    positionClass = styles.cardActive;
                  } else if (index === (activeIndex - 1 + phases.length) % phases.length) {
                    positionClass = styles.cardLeft;
                  } else {
                    positionClass = styles.cardRight;
                  }

                  return (
                    <div key={index} className={`${styles.carouselCard} ${positionClass}`}>
                      <span className={styles.phaseBadge}>{item.phase}</span>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <p className={styles.cardDesc}>{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <button className={`${styles.navButton} ${styles.navNext}`} onClick={handleNext} aria-label="Next step">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

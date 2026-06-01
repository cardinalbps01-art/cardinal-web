import React from 'react';
import Link from 'next/link';
import Container from '../layout/Container';
import Section from '../layout/Section';
import styles from './HomeAbout.module.css';

export default function HomeAbout() {
  return (
    <Section background="var(--color-bg)" spacing="lg">
      <Container>
        <div className={styles.grid}>
          
          {/* Column 1: Kicker */}
          <div className={styles.colKicker}>
            <span className={styles.kickerText}>ABOUT</span>
            <div className={styles.kickerLine}></div>
          </div>
          
          {/* Column 2: Headline */}
          <div className={styles.colHeadline}>
            <h2 className={styles.headline}>
              Empowering Healthcare Through Smart Operations
            </h2>
          </div>
          
          {/* Column 3: Content */}
          <div className={styles.colContent}>
            <p className={styles.leadParagraph}>
              At Cardinal Business Process Solutions, we understand the unique challenges of the home health industry because we work alongside agencies dedicated to delivering compassionate, high-quality patient care.
            </p>
            <p className={styles.paragraph}>
              As trusted partners, we provide specialized business process solutions that help home health organizations streamline operations, strengthen compliance, improve revenue cycle performance, and focus more time on patient outcomes.
            </p>
            <p className={styles.paragraph}>
              Together, we empower agencies to operate with confidence, efficiency, and excellence in every stage of care.
            </p>
            
            <Link href="/about" className={styles.link}>
              About Us
            </Link>
          </div>
          
        </div>
      </Container>
    </Section>
  );
}

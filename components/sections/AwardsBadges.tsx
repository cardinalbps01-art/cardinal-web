import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import styles from './AwardsBadges.module.css';

const awards = [
  "HIPAA Compliant",
  "Medicare Certified",
  "SOC 2 Compliant",
  "EVV Ready",
  "Industry Certified"
];

const ShieldIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

export default function AwardsBadges() {
  return (
    <Section background="var(--color-bg)" spacing="md">
      <Container>
        <h3 className={`text-h4 ${styles.headline}`}>Trusted by Healthcare Organizations Nationwide</h3>
        <div className={styles.badgesRow}>
          {awards.map((award, idx) => (
            <div key={idx} className={styles.badgeItem}>
              <div className={styles.iconWrapper}>
                <ShieldIcon />
              </div>
              <span className={styles.badgeLabel}>{award}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

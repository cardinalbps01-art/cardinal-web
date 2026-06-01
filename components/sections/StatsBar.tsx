import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import Counter from '../ui/Counter';
import styles from './StatsBar.module.css';

export default function StatsBar() {
  return (
    <Section background="var(--color-navy-dark)" spacing="lg">
      <Container>
        <div className={styles.header}>
          <span className={`text-kicker ${styles.kicker}`}>MEASURABLE OUTCOMES</span>
          <h2 className={`text-h2 ${styles.headline}`}>What Successful Integration Looks Like</h2>
        </div>
        
        <div className={styles.grid}>
          <Counter value="30%" label="Reduction in Billing Disruptions" className={styles.stat} />
          <Counter value="50+" label="Healthcare Agencies Supported" className={styles.stat} />
          <Counter value="15+" label="States Covered" className={styles.stat} />
          <Counter value="99.5%" label="HIPAA Compliance Rate" className={styles.stat} />
        </div>
      </Container>
    </Section>
  );
}

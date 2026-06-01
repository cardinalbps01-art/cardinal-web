import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import styles from './TrustBar.module.css';

const trustMetrics = [
  { value: "50+", label: "Agencies Supported" },
  { value: "15+", label: "States Covered" },
  { value: "99.5%", label: "Compliance Accuracy" },
  { value: "HIPAA", label: "Compliant Operations" },
];

export default function TrustBar() {
  return (
    <Section background="#FFFFFF" spacing="sm" className={styles.sectionOverride}>
      <Container>
        <div className={styles.metricsRow}>
          {trustMetrics.map((metric, idx) => (
            <div key={idx} className={styles.metricItem}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

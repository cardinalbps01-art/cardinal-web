import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import Card from '../ui/Card';
import styles from './EngagementModels.module.css';

const models = [
  {
    icon: "",
    title: "Modular Support",
    desc: "Targeted solutions for specific bottlenecks, such as coding, authorization tracking, or aging A/R recovery."
  },
  {
    icon: "",
    title: "End-to-End RCM",
    desc: "Complete outsourcing of your revenue cycle, from initial intake through final payment and reporting."
  },
  {
    icon: "",
    title: "Operational Augmentation",
    desc: "Dedicated offshore or blended teams that act as an extension of your back office to handle volume spikes."
  },
  {
    icon: "",
    title: "Strategic Transformation",
    desc: "M&A integration and workflow standardization to prepare your agency for rapid scaling or sale."
  }
];

export default function EngagementModels() {
  return (
    <Section background="var(--color-bg)" spacing="lg">
      <Container>
        <div className={styles.header}>
          <h2 className={`text-h2 ${styles.headline}`}>Flexible Engagement Models</h2>
          <p className={`text-body-lg ${styles.description}`}>
            Whether you need a full outsourced back-office or targeted support for specific workflows, we adapt to your needs.
          </p>
        </div>
        
        <div className={styles.grid}>
          {models.map((model, idx) => (
            <Card key={idx} className={styles.card}>
              <div className={styles.iconWrapper}>{model.icon}</div>
              <h3 className={`text-h4 ${styles.cardTitle}`}>{model.title}</h3>
              <p className={`text-body ${styles.cardDesc}`}>{model.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

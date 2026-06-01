import React from 'react';
import Link from 'next/link';
import Container from '../layout/Container';
import Section from '../layout/Section';
import styles from './HomeServices.module.css';

const services = [
  {
    title: 'Home Health RCM',
    description: 'Comprehensive back-office support tailored for home health agencies, ensuring compliance and optimizing your PDGM revenue.',
    kicker: 'HOME HEALTH SERVICES',
    items: ['PDGM Optimization', 'OASIS Coding & Review', 'End-to-End Billing'],
  },
  {
    title: 'Hospice RCM',
    description: 'We streamline hospice billing, manage NOE submissions, and ensure accurate Medicare/Medicaid claims.',
    kicker: 'HOSPICE SERVICES',
    items: ['NOE Management', 'HIS Workflow Support', 'Compliance Billing'],
  },
  {
    title: 'Home Care RCM',
    description: 'Optimize your private duty and Medicaid billing with specialized support for authorization tracking and visit reconciliation.',
    kicker: 'HOME CARE SERVICES',
    items: ['Medicaid & EVV Support', 'Authorization Tracking', 'Visit Reconciliation'],
  },
  {
    title: 'Consulting & M&A',
    description: 'Strategic insights and due diligence to support your agency\'s growth, from process optimization to post-merger consolidation.',
    kicker: 'CONSULTING SERVICES',
    items: ['Pre-acquisition Due Diligence', 'EMR System Consolidation', 'Process Optimization'],
  },
];

const CheckIcon = () => (
  <svg className={styles.checkIcon} viewBox="0 0 14 10" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 5L4.5 8.5L13 1" />
  </svg>
);

export default function HomeServices() {
  return (
    <Section background="#ffffff" spacing="lg">
      <Container>
        <div className={styles.grid}>
          
          {/* Column 1: Kicker */}
          <div className={styles.colKicker}>
            <span className={styles.kickerText}>SERVICES</span>
            <div className={styles.kickerLine}></div>
          </div>
          
          {/* Column 2: Cards Grid */}
          <div className={styles.cardsArea}>
            <div className={styles.cardsGrid}>
              {services.map((service, index) => (
                <div key={index} className={styles.card}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDesc}>{service.description}</p>
                  
                  <span className={styles.cardListKicker}>{service.kicker}</span>
                  <div className={styles.cardListLine}></div>
                  
                  <ul className={styles.cardList}>
                    {service.items.map((item, itemIdx) => (
                      <li key={itemIdx} className={styles.cardListItem}>
                        <div className={styles.iconWrapper}>
                          <CheckIcon />
                        </div>
                        <span className={styles.cardListItemText}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <Link href="/services" className={styles.footerLink}>
              View more services →
            </Link>
          </div>
          
        </div>
      </Container>
    </Section>
  );
}

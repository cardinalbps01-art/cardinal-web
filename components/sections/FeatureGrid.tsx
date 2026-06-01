import React from 'react';
import Link from 'next/link';
import Container from '../layout/Container';
import styles from './FeatureGrid.module.css';

export interface Feature {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  bullets?: string[];
  link?: { label: string; href: string };
}

interface FeatureGridProps {
  title?: React.ReactNode;
  description?: string;
  features: Feature[];
  columns?: 3 | 4;
  background?: string;
}

const CheckIcon = () => (
  <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default function FeatureGrid({ title, description, features, columns = 3, background }: FeatureGridProps) {
  const colClass = columns === 3 ? styles.cols3 : styles.cols4;

  return (
    <section className={styles.gridSection} style={background ? { backgroundColor: background } : undefined}>
      <Container>
        {(title || description) && (
          <div className={styles.header}>
            {title && <h2 className={styles.title}>{title}</h2>}
            {description && <p className={styles.description}>{description}</p>}
          </div>
        )}

        <div className={`${styles.cardsContainer} ${colClass}`}>
          {features.map((feature, idx) => (
            <div key={idx} className={styles.card}>
              {feature.icon && (
                <div className={styles.iconWrapper}>
                  {feature.icon}
                </div>
              )}
              
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              
              {feature.description && (
                <p className={styles.cardDescription}>{feature.description}</p>
              )}
              
              {feature.bullets && feature.bullets.length > 0 && (
                <ul className={styles.bulletList}>
                  {feature.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className={styles.bulletItem}>
                      <CheckIcon />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              
              {feature.link && (
                <div className={styles.linkWrapper}>
                  <Link href={feature.link.href} className={styles.cardLink}>
                    {feature.link.label}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

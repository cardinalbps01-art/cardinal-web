import React from 'react';
import Container from '../layout/Container';
import Section from '../layout/Section';
import Button from '../ui/Button';
import styles from './CTABanner.module.css';

interface CTABannerProps {
  headline: React.ReactNode;
  description?: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  variant?: 'red' | 'dark' | 'blue';
  layout?: 'centered' | 'horizontal';
}

export default function CTABanner({
  headline,
  description,
  primaryCTA,
  secondaryCTA,
  variant = 'red',
  layout = 'centered'
}: CTABannerProps) {
  const bgClass = variant === 'red' ? styles.bgRed : variant === 'dark' ? styles.bgDark : styles.bgBlue;

  if (layout === 'horizontal') {
    return (
      <Section spacing="lg">
        <Container>
          <div className={`${styles.horizontalCard} ${bgClass}`}>
            <div className={styles.horizontalText}>
              <h2 className={`text-h2 ${styles.headlineHorizontal}`}>{headline}</h2>
              {description && <p className={`text-body-lg ${styles.descriptionHorizontal}`}>{description}</p>}
            </div>
            <div className={styles.horizontalCtas}>
              <Button href={primaryCTA.href} variant="secondary" size="large" className={styles.btnWhiteSolidBlue}>
                {primaryCTA.label}
              </Button>
              {secondaryCTA && (
                <Button href={secondaryCTA.href} variant="secondary" size="large" className={styles.btnWhiteOutlineBlue}>
                  {secondaryCTA.label}
                </Button>
              )}
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section className={bgClass} spacing="lg">
      <Container>
        <div className={styles.content}>
          <h2 className={`text-h2 ${styles.headline}`}>{headline}</h2>
          {description && <p className={`text-body-lg ${styles.description}`}>{description}</p>}
          <div className={styles.ctas}>
            <Button href={primaryCTA.href} variant="secondary" size="large" className={styles.btnWhiteSolid}>
              {primaryCTA.label}
            </Button>
            {secondaryCTA && (
              <Button href={secondaryCTA.href} variant="secondary" size="large" className={styles.btnWhiteOutline}>
                {secondaryCTA.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

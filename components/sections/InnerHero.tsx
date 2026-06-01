import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Container from '../layout/Container';
import styles from './InnerHero.module.css';

interface InnerHeroProps {
  kicker?: string;
  title: React.ReactNode;
  description: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
}

export default function InnerHero({
  kicker,
  title,
  description,
  primaryCTA,
  secondaryCTA,
  imageSrc,
  imageAlt,
}: InnerHeroProps) {
  return (
    <section className={styles.heroSection}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.textContent}>
            {kicker && <span className={styles.kicker}>{kicker}</span>}
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.description}>{description}</p>
            
            {(primaryCTA || secondaryCTA) && (
              <div className={styles.actions}>
                {primaryCTA && (
                  <Link href={primaryCTA.href} className={styles.primaryBtn}>
                    {primaryCTA.label}
                  </Link>
                )}
                {secondaryCTA && (
                  <Link href={secondaryCTA.href} className={styles.secondaryBtn}>
                    {secondaryCTA.label}
                  </Link>
                )}
              </div>
            )}
          </div>
          
          <div className={styles.imageWrapper}>
            <div className={styles.accentShape}></div>
            <Image 
              src={imageSrc} 
              alt={imageAlt} 
              fill 
              sizes="(max-width: 992px) 100vw, 50vw"
              className={styles.image} 
              priority
              quality={80}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

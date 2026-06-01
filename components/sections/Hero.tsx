"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Container from '../layout/Container';
import Button from '../ui/Button';
import styles from './Hero.module.css';
import ChatWidget from '../ui/ChatWidget';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const headline = "Most billing is reactive. Ours is proactive";
  const words = headline.split(" ");

  return (
    <div className={styles.heroWrapper}>
      <section className={styles.hero}>
        <Image
          src="/images/hero3.jpg"
          alt="Healthcare professionals collaborating on patient care operations"
          fill
          priority
          quality={80}
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.overlay} />
        <Container className={styles.container}>
          <div className={styles.content}>
            <span className={`${styles.kicker} ${styles.fadeElement} ${mounted ? styles.animateFade : ''}`} style={{ animationDelay: '0s' }}>REVENUE CYCLE MANAGEMENT FOR HOME-BASED CARE</span>
            <h1 className={`${styles.headline} ${mounted ? styles.animateHeadline : ''}`}>
              <span className={styles.line}>
                {"Most billing is reactive.".split(" ").map((word, i) => (
                  <React.Fragment key={i}>
                    <span className={styles.word} style={{ animationDelay: `${0.1 * i}s` }}>
                      {word}
                    </span>
                    {i !== "Most billing is reactive.".split(" ").length - 1 && ' '}
                  </React.Fragment>
                ))}
              </span>
              <br />
              <span className={styles.line}>
                {"Ours is proactive".split(" ").map((word, i) => (
                  <React.Fragment key={`l2-${i}`}>
                    <span className={styles.word} style={{ animationDelay: `${0.1 * (i + 4)}s` }}>
                      {word}
                    </span>
                    {i !== "Ours is proactive".split(" ").length - 1 && ' '}
                  </React.Fragment>
                ))}
                <span className={styles.word} style={{ animationDelay: `${0.1 * 7}s` }}>
                  <span className={styles.period}>.</span>
                </span>
              </span>
            </h1>
            <p className={`${styles.description} ${styles.fadeElement} ${mounted ? styles.animateFade : ''}`} style={{ animationDelay: '0.6s' }}>
              We help home health, hospice, and home care agencies improve cash flow, reduce denials, and streamline operations so you can focus on patient care.
            </p>
            <div className={`${styles.ctas} ${styles.fadeElement} ${mounted ? styles.animateFade : ''}`} style={{ animationDelay: '0.8s' }}>
              <Button href="/contact" variant="primary" size="large">Schedule a Call</Button>
              <Button href="/services" variant="secondary" size="large" className={styles.whiteOutlineBtn}>See Our Services</Button>
            </div>
          </div>
          <ChatWidget />
        </Container>
      </section>
    </div>
  );
}

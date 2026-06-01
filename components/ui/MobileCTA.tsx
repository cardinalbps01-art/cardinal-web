"use client";

import { useState, useEffect } from 'react';
import Button from './Button';
import styles from './MobileCTA.module.css';

export default function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${styles.bar} ${show ? styles.visible : ''}`}>
      <Button href="/contact" variant="primary" size="large" className={styles.cta}>
        Schedule a Call
      </Button>
    </div>
  );
}

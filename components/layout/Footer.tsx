import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z" />
    <path d="M4 20l6.768 -6.768" />
    <path d="M13.232 10.768l6.768 -6.768" />
  </svg>
);

const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

import Container from './Container';
import Section from './Section';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Main Footer Content */}
      <Section background="var(--color-navy-dark)" spacing="lg">
        <Container>
          <div className={styles.grid}>
            {/* Column 1: Services */}
            <div className={styles.column}>
              <h3 className={styles.columnTitle}>Services</h3>
              <ul className={styles.linkList}>
                <li><Link href="/services">Home Health RCM</Link></li>
                <li><Link href="/services">Hospice RCM</Link></li>
                <li><Link href="/services">Home Care RCM</Link></li>
                <li><Link href="/services">Claims & AR</Link></li>
                <li><Link href="/ma-support">M&A Support</Link></li>
              </ul>
            </div>

            {/* Column 2: Company */}
            <div className={styles.column}>
              <h3 className={styles.columnTitle}>Company</h3>
              <ul className={styles.linkList}>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/resources">Resources</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="#">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Column 3: Connect */}
            <div className={styles.column}>
              <h3 className={styles.columnTitle}>Connect</h3>
              <ul className={styles.linkList}>
                <li><a href="tel:+10000000000">Phone number</a></li>
                <li><a href="mailto:contact@cardinalbps.com">Email address</a></li>
              </ul>
              <div className={styles.socialRow}>
                <a href="#" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
                <a href="#" aria-label="X (Twitter)"><TwitterIcon size={20} /></a>
                <a href="#" aria-label="Facebook"><FacebookIcon size={20} /></a>
                <a href="#" aria-label="Instagram"><InstagramIcon size={20} /></a>
              </div>
            </div>
          </div>

          <div className={styles.dividerLine}></div>

          <div className={styles.bottomBar}>
            <div className={styles.logoCol}>
              <div className={styles.logoBackground}>
                <Image 
                  src="/images/caridnal bps logo2.png" 
                  alt="Cardinal BPS Logo" 
                  width={0} 
                  height={0} 
                  sizes="100vw" 
                  style={{ width: 'auto', height: '40px' }} 
                />
              </div>
              <p className={styles.tagline}>Operational Support for Home Health, Hospice &amp; Home Care Organizations</p>
            </div>
            
            <div className={styles.legalLinks}>
              <p>© 2026 Cardinal Business Process Solutions. All rights reserved.</p>
              <div className={styles.legalSublinks}>
                <Link href="#">Privacy Policy</Link>
                <span>·</span>
                <Link href="#">Accessibility</Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </footer>
  );
}

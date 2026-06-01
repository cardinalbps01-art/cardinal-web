"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import Container from './Container';
import Button from '../ui/Button';
import styles from './Navbar.module.css';

const navData = [
  {
    title: 'Services',
    links: [
      { name: 'Revenue Cycle Management', href: '/services' },
      { name: 'Clinical Coding & OASIS', href: '/clinical-coding' },
      { name: 'M&A Operational Support', href: '/ma-support' },
    ]
  },
  {
    title: 'Industries',
    links: [
      { name: 'Home Health', href: '/industries#home-health' },
      { name: 'Hospice', href: '/industries#hospice' },
      { name: 'Home Care', href: '/industries#home-care' },
    ]
  },
  {
    title: 'Resources',
    links: [
      { name: 'Industry Insights', href: '/resources' },
      { name: 'FAQ', href: '/resources#faq' },
    ]
  },
  {
    title: 'About',
    links: [
      { name: 'Our Team', href: '/about#team' },
      { name: 'Why Cardinal BPS', href: '/about#why-us' },
    ]
  }
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <div style={{ height: '90px', width: '100%' }} />
      <header 
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}
      >
        <Container className={styles.container}>
          <div className={styles.left}>
            <Link href="/" onClick={closeMobileMenu} className={styles.logoLink}>
              <div className={styles.logoWrapper}>
                <Image 
                  src="/images/caridnal bps logo2.png" 
                  alt="Cardinal BPS Logo" 
                  fill
                  sizes="(max-width: 768px) 359px, (max-width: 1024px) 449px, 538px"
                  priority
                  className={styles.logo}
                  style={{ objectFit: 'contain', objectPosition: 'left center' }}
                />
              </div>
          </Link>
        </div>

        <nav className={styles.center}>
          {navData.map((category) => (
            <div key={category.title} className={styles.dropdownItem}>
              <button className={styles.navLink}>
                {category.title}
                <ChevronDown size={16} className={styles.chevron} />
              </button>
              <div className={styles.dropdownMenu}>
                {category.links.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    className={styles.dropdownLink}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className={styles.dropdownItem}>
            <Link href="/contact" className={styles.navLink}>
              Contact
            </Link>
          </div>
        </nav>

        <div className={styles.right}>
          <Button href="/contact" variant="primary">Schedule a Call</Button>
        </div>

        <button 
          className={styles.mobileMenuBtn} 
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={28} />
        </button>
      </Container>

      {/* Mobile Menu Panel */}
      <div className={`${styles.mobilePanel} ${mobileMenuOpen ? styles.mobilePanelOpen : ''}`}>
        <div className={styles.mobileHeader}>
          <div style={{ position: 'relative', width: '160px', height: '36px' }}>
            <Image 
              src="/images/caridnal bps logo2.png" 
              alt="Cardinal BPS Logo" 
              fill
              style={{ objectFit: 'contain', objectPosition: 'left center' }} 
            />
          </div>
          <button 
            className={styles.mobileCloseBtn} 
            onClick={closeMobileMenu}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
        </div>
        
        <nav className={styles.mobileNav}>
          {navData.map((category) => (
            <div key={category.title} className={styles.mobileCategory}>
              <span className={styles.mobileCategoryTitle}>{category.title}</span>
              {category.links.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={styles.mobileNavLink}
                  onClick={closeMobileMenu}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          ))}
          <div className={styles.mobileCategory}>
            <Link 
              href="/contact"
              className={styles.mobileCategoryTitle}
              style={{ borderBottom: 'none', paddingBottom: 0 }}
              onClick={closeMobileMenu}
            >
              Contact
            </Link>
          </div>
        </nav>
        
        <div className={styles.mobileFooter}>
          <Button href="/contact" variant="primary" size="large" className={styles.mobileCta}>
            Schedule a Call
          </Button>
        </div>
      </div>
      
      {/* Overlay */}
      {mobileMenuOpen && (
        <div className={styles.overlay} onClick={closeMobileMenu} />
      )}
    </header>
    </>
  );
}

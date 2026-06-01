"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Container from '../layout/Container';
import Section from '../layout/Section';
import Card from '../ui/Card';
import Counter from '../ui/Counter';
import Button from '../ui/Button';
import styles from './CaseStudies.module.css';

const caseStudies = [
  {
    id: "home-health",
    tab: "Home Health",
    quote: "Cardinal BPS completely overhauled our billing processes after our recent acquisition. We reduced our AR days by 30% and unified our clinical documentation workflows in less than a month.",
    author: "Sarah J.",
    title: "CFO",
    company: "Regional Home Health Partner",
    image: "/images/sarah.jpg",
    stats: [
      { value: "30%", label: "Reduction in AR days" },
      { value: "45", label: "Days to integration" }
    ]
  },
  {
    id: "hospice",
    tab: "Hospice",
    quote: "Managing NOE compliance across three new hospice branches was a nightmare before Cardinal stepped in. Now we have 100% visibility and zero compliance anxiety.",
    author: "Michael T.",
    title: "VP of Operations",
    company: "Compassionate Care Hospice",
    image: "/images/michael.jpg",
    stats: [
      { value: "100%", label: "NOE compliance rate" },
      { value: "$2M+", label: "Recovered revenue" }
    ]
  },
  {
    id: "home-care",
    tab: "Home Care",
    quote: "The EVV tracking and Medicaid billing consolidation they provided allowed us to scale our caregiver network without adding massive back-office overhead.",
    author: "Elena R.",
    title: "CEO",
    company: "Summit Home Care Solutions",
    image: "/images/elena.jpg",
    stats: [
      { value: "40%", label: "Less administrative overhead" },
      { value: "500+", label: "Caregivers supported" }
    ]
  }
];

export default function CaseStudies() {
  const [activeTab, setActiveTab] = useState(caseStudies[0].id);
  const activeStudy = caseStudies.find(study => study.id === activeTab) || caseStudies[0];

  return (
    <Section background="var(--color-bg)" spacing="lg">
      <Container>
        <div className={styles.hubspotHeader}>
          <div className={styles.badgeArea}>
            <span className={styles.badge}>Case Studies</span>
          </div>
          <div className={styles.headlineArea}>
            <h2 className={styles.headline}>Remarkable results for every client.</h2>
          </div>
          <div className={styles.buttonArea}>
            <Link href="/resources" className={styles.outlineBtn}>See all case studies</Link>
          </div>
          <div className={styles.descArea}>
            <p className={styles.description}>
              Healthcare organizations trust Cardinal BPS. The proof is in our partners' success.
            </p>
          </div>
        </div>

        <div className={styles.tabsContainer}>
          <div className={styles.tabs}>
            {caseStudies.map((study) => (
              <button
                key={study.id}
                className={`${styles.tabBtn} ${activeTab === study.id ? styles.activeTab : ''}`}
                onClick={() => setActiveTab(study.id)}
              >
                {study.tab}
              </button>
            ))}
          </div>
        </div>

        <Card className={styles.testimonialCard} hoverable={false}>
          <div className={styles.cardLayout}>
            <div className={styles.imagePlaceholder}>
              {activeStudy.image ? (
                <Image
                  src={activeStudy.image}
                  alt={activeStudy.author}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                  quality={75}
                />
              ) : (
                <div className={styles.placeholderPattern}></div>
              )}
            </div>
            
            <div className={styles.cardContent}>
              <blockquote className={styles.quote}>
                "{activeStudy.quote}"
              </blockquote>
              
              <div className={styles.attribution}>
                <div className={styles.authorName}>{activeStudy.author}</div>
                <div className={styles.authorTitle}>{activeStudy.title}, {activeStudy.company}</div>
              </div>

              <div className={styles.statsRow}>
                {activeStudy.stats.map((stat, i) => (
                  <Counter key={`${activeStudy.id}-${i}`} value={stat.value} label={stat.label} className={styles.statCounter} />
                ))}
              </div>
              
              <Button href="/resources" variant="tertiary" className={styles.readFullLink}>
                Read full case study →
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
}

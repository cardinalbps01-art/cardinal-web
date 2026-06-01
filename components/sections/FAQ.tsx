"use client";

import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import Container from '../layout/Container';
import styles from './FAQ.module.css';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
  id?: string;
}

export default function FAQ({ items, title = "Frequently Asked Questions", id }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id={id} className={styles.faqSection}>
      <Container>
        {title && (
          <div className={styles.header}>
            <h2 className={`text-h2 ${styles.headline}`}>{title}</h2>
          </div>
        )}
        <div className={styles.accordion}>
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className={styles.item}>
                <button 
                  className={styles.trigger}
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                >
                  <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>
                    <ChevronRight size={24} strokeWidth={2} />
                  </span>
                  <span className={styles.question}>{item.question}</span>
                </button>
                <div 
                  className={`${styles.contentWrapper} ${isOpen ? styles.contentOpen : ''}`}
                >
                  <div className={styles.contentInner}>
                    <p className={styles.answer}>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

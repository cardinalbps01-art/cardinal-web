"use client";

import React, { useState } from 'react';
import { Plus, Minus, ChevronDown } from 'lucide-react';
import styles from './Accordion.module.css';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
  variant?: 'standard' | 'pill';
}

export default function Accordion({ items, className = '', variant = 'standard' }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const isPill = variant === 'pill';

  return (
    <div className={`${styles.accordion} ${isPill ? styles.accordionPill : ''} ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className={`${styles.item} ${isPill ? styles.itemPill : ''}`}>
            <button 
              className={styles.trigger}
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
            >
              <span className={isPill ? styles.questionPill : `text-h4 ${styles.question}`}>{item.question}</span>
              <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>
                {isPill ? (
                  <ChevronDown size={20} />
                ) : (
                  isOpen ? <Minus size={20} /> : <Plus size={20} />
                )}
              </span>
            </button>
            <div 
              className={`${styles.contentWrapper} ${isOpen ? styles.contentOpen : ''}`}
            >
              <div className={styles.contentInner}>
                <p className={isPill ? styles.answerPill : `text-body-lg ${styles.answer}`}>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

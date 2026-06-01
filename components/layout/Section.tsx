import React from 'react';
import styles from './Section.module.css';

interface SectionProps {
  children: React.ReactNode;
  spacing?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
  background?: string;
  className?: string;
  id?: string;
}

export default function Section({ 
  children, 
  spacing = 'md', 
  background, 
  className = '', 
  id 
}: SectionProps) {
  return (
    <section 
      id={id}
      className={`${styles.section} ${styles[`spacing-${spacing}`]} ${className}`}
      style={background ? { background } : undefined}
    >
      {children}
    </section>
  );
}

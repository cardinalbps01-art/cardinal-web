"use client";

import React from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'default' | 'large';
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'default',
  href,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const rootClass = `${styles.button} ${styles[`variant-${variant}`]} ${styles[`size-${size}`]} ${className}`;

  const isCalendly = typeof children === 'string' && children.toLowerCase().includes('schedule a call');

  if (isCalendly) {
    return (
      <button 
        className={rootClass} 
        onClick={(e) => {
          e.preventDefault();
          if (typeof window !== 'undefined' && (window as any).Calendly) {
            (window as any).Calendly.initPopupWidget({url: 'https://calendly.com/blazeblessan123'});
          }
        }}
        {...props}
      >
        {children}
      </button>
    );
  }

  if (href) {
    return (
      <Link href={href} className={rootClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={rootClass} {...props}>
      {children}
    </button>
  );
}

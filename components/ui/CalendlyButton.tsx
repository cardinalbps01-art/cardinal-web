"use client";

import React from 'react';
import buttonStyles from './Button.module.css';

export default function CalendlyButton() {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // @ts-ignore
    if (typeof window !== 'undefined' && window.Calendly) {
      // @ts-ignore
      window.Calendly.initPopupWidget({ url: 'https://calendly.com/blazeblessan123' });
    }
  };

  return (
    <button 
      className={`${buttonStyles.button} ${buttonStyles['size-large']} ${buttonStyles['variant-primary']}`}
      onClick={handleClick}
    >
      Book a Call
    </button>
  );
}

"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import styles from './Counter.module.css';

interface CounterProps {
  value: string; // e.g., "30%", "50+", "15"
  label: string;
  duration?: number;
  className?: string;
}

export default function Counter({ value, label, duration = 2000, className = '' }: CounterProps) {
  const { ref, isInView } = useInView({ threshold: 0.5 });
  const [count, setCount] = useState(0);
  
  // Extract number and suffix/prefix
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const prefix = value.match(/^[^\d]+/)?.[0] || '';
  const suffix = value.match(/[^\d]+$/)?.[0] || '';

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // easeOutQuart easing function
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * numericValue));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, numericValue, duration]);

  return (
    <div className={`${styles.counter} ${className}`} ref={ref}>
      <div className={`text-stat ${styles.value}`}>
        {prefix}{count}{suffix}
      </div>
      <div className={`text-body ${styles.label}`}>{label}</div>
    </div>
  );
}

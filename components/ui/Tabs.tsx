"use client";

import React, { useState, useRef, useEffect } from 'react';
import styles from './Tabs.module.css';

export interface TabItem {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  className?: string;
}

export default function Tabs({ tabs, className = '' }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const activeTab = tabsRef.current[activeIndex];
    if (activeTab) {
      setIndicatorStyle({
        left: activeTab.offsetLeft,
        width: activeTab.offsetWidth,
      });
    }
  }, [activeIndex]);

  return (
    <div className={`${styles.tabsContainer} ${className}`}>
      <div className={styles.tabListWrapper}>
        <div className={styles.tabList} role="tablist">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              ref={el => { tabsRef.current[idx] = el; }}
              className={`${styles.tabBtn} ${activeIndex === idx ? styles.active : ''}`}
              role="tab"
              aria-selected={activeIndex === idx}
              onClick={() => setActiveIndex(idx)}
            >
              <span className={`text-h4 ${styles.tabLabel}`}>{tab.label}</span>
            </button>
          ))}
          <div className={styles.indicator} style={{ left: indicatorStyle.left, width: indicatorStyle.width }} />
        </div>
      </div>
      
      <div className={styles.tabContent}>
        {tabs.map((tab, idx) => (
          <div
            key={idx}
            className={`${styles.contentPanel} ${activeIndex === idx ? styles.contentActive : ''}`}
            role="tabpanel"
            hidden={activeIndex !== idx}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}

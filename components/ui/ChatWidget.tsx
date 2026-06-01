"use client";

import React from 'react';
import Image from 'next/image';
import styles from './ChatWidget.module.css';

export default function ChatWidget() {
  return (
    <div className={styles.chatWidget}>
      <div className={`${styles.bubble} ${styles.userBubble}`}>
        <div className={`${styles.header} ${styles.userHeader}`}>
          <div className={styles.avatar}>
            <Image src="/images/profile.jpg" alt="Zack, Cardinal BPS client" width={22} height={22} className={styles.avatarImg} />
          </div>
          <span className={styles.name}>Zack</span>
        </div>
        <p className={styles.message}>
          Our agency is seeing higher denial rates and delayed payments recently.
        </p>
      </div>

      <div className={`${styles.bubble} ${styles.agentBubble}`}>
        <div className={styles.header}>
          <div className={`${styles.avatar} ${styles.agentAvatar}`}>
            <Image src="/images/icon.png" alt="Cardinal BPS" width={22} height={22} className={styles.avatarImg} style={{ filter: 'none', objectFit: 'contain' }} />
          </div>
          <span className={styles.name}>Cardinal BPS</span>
        </div>
        <p className={styles.message}>
          Our specialized RCM team can resolve those bottlenecks, reduce denials, and accelerate your cash flow.
        </p>
      </div>
    </div>
  );
}

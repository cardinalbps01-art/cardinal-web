"use client";

import React, { useState } from 'react';
import styles from './ContactForm.module.css';
import buttonStyles from '../ui/Button.module.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    orgName: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const subject = `New Inquiry from ${formData.fullName} - ${formData.orgName}`;
    const body = `Name: ${formData.fullName}
Email: ${formData.email}
Organization: ${formData.orgName}
Service Interest: ${formData.service}

Message:
${formData.message}`;

    window.location.href = `mailto:blazeblessan123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className={styles.successState}>
        <div className={styles.successIcon}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h3 className="text-h3" style={{ color: 'var(--color-text-primary)', marginBottom: '16px' }}>Message Sent!</h3>
        <p className="text-body" style={{ color: 'var(--color-text-secondary)', textAlign: 'center' }}>
          Thank you for reaching out. Our team will review your inquiry and get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <input
            type="text"
            id="fullName"
            name="fullName"
            className={styles.input}
            placeholder=" "
            required
            value={formData.fullName}
            onChange={handleChange}
          />
          <label htmlFor="fullName" className={styles.label}>Full Name *</label>
        </div>

        <div className={styles.formGroup}>
          <input
            type="email"
            id="email"
            name="email"
            className={styles.input}
            placeholder=" "
            required
            value={formData.email}
            onChange={handleChange}
          />
          <label htmlFor="email" className={styles.label}>Email Address *</label>
        </div>

        <div className={styles.formGroup}>
          <input
            type="text"
            id="orgName"
            name="orgName"
            className={styles.input}
            placeholder=" "
            required
            value={formData.orgName}
            onChange={handleChange}
          />
          <label htmlFor="orgName" className={styles.label}>Organization Name *</label>
        </div>
      </div>

      <div className={styles.formGroup}>
        <select
          id="service"
          name="service"
          className={`${styles.input} ${styles.select} ${formData.service ? styles.hasValue : ''}`}
          required
          value={formData.service}
          onChange={handleChange}
        >
          <option value="" disabled hidden></option>
          <option value="Home Health RCM">Home Health RCM</option>
          <option value="Hospice RCM">Hospice RCM</option>
          <option value="Home Care RCM">Home Care RCM</option>
          <option value="M&A Support">M&A Support</option>
          <option value="Other">Other</option>
        </select>
        <label htmlFor="service" className={styles.label}>Service Interest *</label>
        <div className={styles.selectArrow}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>

      <div className={styles.formGroup}>
        <textarea
          id="message"
          name="message"
          className={`${styles.input} ${styles.textarea}`}
          placeholder=" "
          value={formData.message}
          onChange={handleChange}
        ></textarea>
        <label htmlFor="message" className={styles.label}>How can we help you?</label>
      </div>

      <button type="submit" className={`${buttonStyles.button} ${buttonStyles['size-large']} ${buttonStyles['variant-primary']} ${styles.submitBtn}`} disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>

      <div className={styles.trustBadge}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
        <span>Your data is secure and will never be shared.</span>
      </div>
    </form>
  );
}

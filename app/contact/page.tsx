import React from 'react';
import { Metadata } from 'next';
import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import ContactForm from '@/components/forms/ContactForm';
import InnerHero from '@/components/sections/InnerHero';
import CalendlyButton from '@/components/ui/CalendlyButton';
import Script from 'next/script';

import { localBusinessSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: "Contact Us | Cardinal BPS Consultation",
  description: "Contact our team of post-acute care experts to discuss scalable RCM solutions, offshore staffing, and M&A integration support.",
};

export default function ContactPage() {
  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: "Home", item: "https://cardinalbps.com" },
          { name: "Contact", item: "https://cardinalbps.com/contact" }
        ])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />
      <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <InnerHero 
        kicker="CONTACT US"
        title="Let's Talk About Your Operations"
        description="Ready to streamline your agency's operations? Let's start a conversation."
        imageSrc="/images/contact.jpg"
        imageAlt="Contact us"
      />

      {/* Main Content: 2-Column Split */}
      <Section background="var(--color-bg)" spacing="lg">
        <Container>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '48px',
          }} className="contact-grid">
            
            {/* Left Column (60%): Form */}
            <div style={{ flex: '1 1 60%' }}>
              <div style={{ marginBottom: '32px' }}>
                <h2 className="text-h2" style={{ color: 'var(--color-text-primary)', marginBottom: '16px' }}>Send us a message</h2>
                <p className="text-body" style={{ color: 'var(--color-text-secondary)' }}>Fill out the form below and an operational expert will respond promptly.</p>
              </div>
              <ContactForm />
            </div>

            {/* Right Column (40%): Info Panel */}
            <div style={{ flex: '1 1 40%' }}>
              <div style={{
                backgroundColor: 'var(--color-navy-dark)',
                color: '#FFFFFF',
                padding: '48px 32px',
                borderRadius: 'var(--radius-card)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <h3 className="text-h3" style={{ marginBottom: '32px' }}>Get in Touch</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ color: 'var(--color-red)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    </div>
                    <div>
                      <span style={{ display: 'block', fontWeight: 600, marginBottom: '4px' }}>Phone</span>
                      <a href="tel:#" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>[Client to provide]</a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ color: 'var(--color-red)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    </div>
                    <div>
                      <span style={{ display: 'block', fontWeight: 600, marginBottom: '4px' }}>Email</span>
                      <a href="mailto:#" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>[Client to provide]</a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ color: 'var(--color-red)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    </div>
                    <div>
                      <span style={{ display: 'block', fontWeight: 600, marginBottom: '4px' }}>Office Hours</span>
                      <span style={{ color: 'rgba(255,255,255,0.85)' }}>Monday – Friday<br />9:00 AM – 6:00 PM EST</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '48px' }}>
                  <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#FFFFFF', textDecoration: 'none', fontWeight: 600 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    Follow us on LinkedIn
                  </a>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </Section>

      {/* Consultation CTA */}
      <Section background="var(--color-surface)" spacing="lg">
        <Container>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h2 className="text-h2" style={{ color: 'var(--color-text-primary)', marginBottom: '24px' }}>Schedule Your Free Consultation</h2>
            <p className="text-body-lg" style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
              Book a 30-minute call with our team to discuss your operational needs.
            </p>
            <CalendlyButton />
          </div>
        </Container>
      </Section>
    </>
  );
}

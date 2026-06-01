import React from 'react';
import { Metadata } from 'next';
import InnerHero from '@/components/sections/InnerHero';
import ServiceTabs from '@/components/sections/ServiceTabs';
import RevenueCycleBreakdown from '@/components/sections/RevenueCycleBreakdown';
import EngagementModels from '@/components/sections/EngagementModels';
import FAQ from '@/components/sections/FAQ';
import CTABanner from '@/components/sections/CTABanner';

const servicesFaqs = [
  { 
    question: "How quickly can you implement your RCM solutions?", 
    answer: "We can typically complete the onboarding and system integration process within 2-4 weeks, depending on the complexity of your current setup." 
  },
  { 
    question: "Do you integrate with our existing EMR platform?", 
    answer: "Yes, we work seamlessly with all major home health and hospice EMRs, including WellSky, MatrixCare, Axxess, and Homecare Homebase." 
  }
];

import { serviceSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: "Home Health & Hospice RCM Services | Cardinal BPS",
  description: "End-to-end RCM services: intake, OASIS coding, claims submission, AR recovery, and EDI enrollment for home health, hospice, and home care.",
};

export default function ServicesPage() {
  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: "Home", item: "https://cardinalbps.com" },
          { name: "Services", item: "https://cardinalbps.com/services" }
        ])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(
          "Revenue Cycle Management",
          "Comprehensive back-office revenue cycle management for all post-acute care settings.",
          "https://cardinalbps.com/services"
        )) }}
      />
      <InnerHero 
        kicker="OUR SERVICES"
        title="Specialized Revenue Cycle Management for Home-Based Care"
        description="Cardinal BPS delivers intelligent, scalable, and performance-focused RCM solutions for home health, hospice, and home care agencies."
        primaryCTA={{ label: "Schedule Consultation", href: "/contact" }}
        imageSrc="/images/revenue.jpg"
        imageAlt="Specialized Revenue Cycle Management"
      />

      <ServiceTabs />
      <RevenueCycleBreakdown />
      {/* Engagement Models */}
      <EngagementModels />

      {/* FAQ */}
      <FAQ items={servicesFaqs} />

      {/* CTABanner */}
      <CTABanner 
        headline={<>Transform Revenue Cycle Performance<span className="period">.</span></>}
        description="Stop leaving money on the table. Let Cardinal BPS optimize your billing, accelerate your cash flow, and simplify your operations."
        primaryCTA={{ label: "Book a Consultation", href: "/contact" }}
        secondaryCTA={{ label: "Learn About M&A Support", href: "/ma-support" }}
        variant="red"
      />
    </>
  );
}

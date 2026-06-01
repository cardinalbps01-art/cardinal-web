import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";

import ServiceHighlights from "@/components/sections/ServiceHighlights";
import MATimeline from "@/components/sections/MATimeline";
import CaseStudies from "@/components/sections/CaseStudies";
import HomeAbout from "@/components/sections/HomeAbout";
import HomeServices from "@/components/sections/HomeServices";
import CTABanner from "@/components/sections/CTABanner";

export default function Home() {
  const orgSchemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cardinal BPS",
    url: "https://cardinalbps.com",
    logo: "https://cardinalbps.com/logo.png",
    description: "Expert business process solutions for home health, hospice, and home care agencies.",
    sameAs: [
      "https://www.linkedin.com/company/cardinalbps"
    ]
  };

  return (
    <>
      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchemaData) }}
      />
      <Hero />
      <TrustBar />
      <HomeAbout />
      <HomeServices />
      <ServiceHighlights />
      <MATimeline />
      <CaseStudies />
      <CTABanner 
        headline={<>Still Have Questions?<br />Let&apos;s Talk<span className="period">.</span></>}
        description="Book a free 30-minute consultation with our team to discuss your specific operational needs."
        primaryCTA={{ label: "Schedule a Call", href: "/contact" }}
        secondaryCTA={{ label: "Explore Services", href: "/services" }}
        variant="red"
        layout="horizontal"
      />
    </>
  );
}

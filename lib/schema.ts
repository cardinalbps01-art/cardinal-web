export function organizationSchema() {
  return {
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
}

export function serviceSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    provider: {
      "@type": "Organization",
      name: "Cardinal BPS"
    },
    description: description,
    url: url
  };
}

export function breadcrumbSchema(items: { name: string, item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item
    }))
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Cardinal Business Process Solutions",
    alternateName: "Cardinal BPS",
    image: "https://cardinalbps.com/images/caridnal bps logo2.png",
    url: "https://cardinalbps.com",
    email: "contact@cardinalbps.com",
    description: "Specialized business process solutions, RCM, and M&A operational support for home health, hospice, and home care agencies.",
    areaServed: {
      "@type": "Country",
      name: "United States"
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      opens: "09:00",
      closes: "18:00"
    }
  };
}

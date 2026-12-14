import { SITE_CONFIG } from "@/data/site";
import { SERVICES, type ServiceItem } from "@/data/services";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.businessName,
    alternateName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    telephone: "+91-72046-51881",
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.siteUrl}/images/hero-commercial.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "#254, Near Shiva Temple, Ambedkar Nagar, 7th Cross, Whitefield",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560066",
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Bengaluru",
      },
      {
        "@type": "Place",
        name: "Whitefield, Bengaluru",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-72046-51881",
      contactType: "customer service",
      name: SITE_CONFIG.contactPerson,
      email: SITE_CONFIG.email,
      areaServed: "IN",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Facility Management Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({ service }: { service: ServiceItem }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
    image: `${SITE_CONFIG.siteUrl}${service.image}`,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.businessName,
      telephone: "+91-72046-51881",
      email: SITE_CONFIG.email,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "#254, Near Shiva Temple, Ambedkar Nagar, 7th Cross, Whitefield",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560066",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Bengaluru",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

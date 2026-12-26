import React from "react";
import { siteConfig } from "@/data/siteConfig";

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["NGO", "Organization", "LocalBusiness"],
      "@id": "https://sdspmnanded.org/#organization",
      name: siteConfig.nameEn,
      alternateName: siteConfig.shortName,
      url: "https://sdspmnanded.org/",
      logo: {
        "@type": "ImageObject",
        url: "https://sdspmnanded.org/images/logo.jpg",
      },
      image: "https://sdspmnanded.org/images/logo.jpg",
      description:
        "Registered charitable educational and social welfare NGO serving Nanded district, Maharashtra since 1986 through schools, digital classrooms, TB & HIV/AIDS health awareness, women's self-help groups, and folk arts.",
      foundingDate: "1986-03-24",
      founder: {
        "@type": "Person",
        name: siteConfig.founderEn,
      },
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Shri Chhatrapati Shivaji Vidyalaya, Near Hadco Bus Stop, CIDCO-2",
        addressLocality: "Nanded",
        addressRegion: "MH",
        postalCode: "431603",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Nanded District, Maharashtra, India",
      },
      identifier: [
        {
          "@type": "PropertyValue",
          name: "MCA CSR-1",
          value: "CSR00121230",
        },
        {
          "@type": "PropertyValue",
          name: "80G URN",
          value: "AALTS1386CF20261",
        },
        {
          "@type": "PropertyValue",
          name: "12A URN",
          value: "AALTS1386CE20261",
        },
        {
          "@type": "PropertyValue",
          name: "NITI Aayog NGO Darpan",
          value: "MH/2026/1288955",
        },
        {
          "@type": "PropertyValue",
          name: "Bombay Public Trusts Act, 1950",
          value: "F-1288 (Nanded)",
        },
      ],
      sameAs: [
        "https://ngodarpan.gov.in/",
        "https://www.mca.gov.in/",
        "https://github.com/pritcool2003/dspmnanded",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        contactType: "CSR, Donations & General Inquiries",
        areaServed: "IN",
        availableLanguage: ["English", "Marathi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://sdspmnanded.org/#website",
      url: "https://sdspmnanded.org/",
      name: siteConfig.nameEn,
      inLanguage: ["en", "mr"],
      publisher: {
        "@id": "https://sdspmnanded.org/#organization",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://sdspmnanded.org/#webpage",
      url: "https://sdspmnanded.org/",
      name: `${siteConfig.nameEn} | ${siteConfig.taglineEn}`,
      isPartOf: {
        "@id": "https://sdspmnanded.org/#website",
      },
      about: {
        "@id": "https://sdspmnanded.org/#organization",
      },
      description:
        "Serving Nanded District since 1986 through education, TB & HIV/AIDS health awareness, women's empowerment (SHGs), and community welfare. MCA CSR-1, 12A & 80G registered NGO.",
      inLanguage: "en",
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
    />
  );
}

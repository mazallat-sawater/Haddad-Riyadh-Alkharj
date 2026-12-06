
import { KeywordResearch } from "@/types/seo.types";
import { client } from "@/config/client";

const SITE = (client.siteUrl || "").replace(/\/$/, "");

export const generateLocalBusinessSchema = (
  _pageData: unknown,
  keywords: KeywordResearch
) => {
  const regions = keywords.targetRegions?.length
    ? keywords.targetRegions
    : ["الرياض", "الخرج"];

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: client.companyName,
    description: client.description,
    telephone: `+${client.phoneIntl}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "الرياض",
      addressRegion: "منطقة الرياض",
      addressCountry: "SA",
    },
    areaServed: regions.map((region) => ({
      "@type": "City",
      name: region,
    })),
    keywords: [
      keywords.primary,
      ...keywords.secondary,
      ...keywords.longTail,
    ].join(", "),
  };

  if (SITE) {
    schema.url = SITE;
    schema.image = `${SITE}/logo.svg`;
  }

  return schema;
};

export const generateFAQSchema = (
  faqs: Array<{ question: string; answer: string }>
) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
};

export const generateBreadcrumbSchema = (
  breadcrumbs: Array<{ name: string; url: string }>
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

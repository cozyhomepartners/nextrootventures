// Shared search metadata helpers. Sitewide identity lives here; each leaf route
// passes its own title, description, and path so page identity never conflicts.

export const SITE_URL = "https://nextrootventures.com";
export const SITE_NAME = "NextRoot Ventures";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const LAST_MODIFIED = "2026-11-26";

export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#charles-hsieh`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

type PageHeadInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  jsonLd?: Record<string, unknown>[];
};

export function pageHead({ title, description, path, keywords, jsonLd = [] }: PageHeadInput) {
  const url = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(keywords?.length ? [{ name: "keywords", content: keywords.join(", ") }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "NextRoot Ventures: fractional VP of Sales and real estate investing consulting by Charles Hsieh",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.length
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLd }),
          },
        ]
      : [],
  };
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPage(path: string, faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// Sitewide entities, referenced by @id from every page.
export const personEntity = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Charles Hsieh",
  jobTitle: "Fractional VP of Sales and founder of NextRoot Ventures",
  description:
    "Sales leader who took products from $0 to $25M ARR at Google and $0 to $6M ARR at Blind, now advising startup founders on go-to-market and coaching new real estate investors.",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  worksFor: [{ "@id": ORG_ID }, { "@type": "Organization", name: "VibeDecision" }],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Illinois Urbana-Champaign" },
    { "@type": "CollegeOrUniversity", name: "Tsinghua University" },
  ],
  homeLocation: { "@type": "Place", name: "San Francisco, CA" },
  knowsAbout: [
    "Fractional sales leadership",
    "Go-to-market strategy",
    "B2B SaaS sales",
    "Sales playbooks",
    "Pricing and packaging",
    "Sales hiring",
    "Founder-led sales",
    "Real estate investing",
    "Rental property underwriting",
    "DSCR loans",
  ],
  sameAs: ["https://www.linkedin.com/in/chsieh", "https://charleshsieh.com/"],
};

export const organizationEntity = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.svg`,
  image: OG_IMAGE,
  description:
    "Fractional VP of Sales and go-to-market consulting for seed to Series B startups, plus real estate investing consulting for first-time investors.",
  founder: { "@id": PERSON_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
  sameAs: ["https://www.linkedin.com/in/chsieh"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Consulting services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@id": `${SITE_URL}/fractional-vp-of-sales#service` } },
      {
        "@type": "Offer",
        itemOffered: { "@id": `${SITE_URL}/real-estate-investing-consultant#service` },
      },
    ],
  },
};

export const websiteEntity = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
};

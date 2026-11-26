import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import type { FaqItem } from "@/components/site/Faq";
import {
  ORG_ID,
  PERSON_ID,
  SITE_URL,
  breadcrumb,
  faqPage,
  organizationEntity,
  pageHead,
  personEntity,
} from "@/lib/seo";

const path = "/real-estate-investing-consultant";
const title = "Real Estate Investing Consultant & Coach | NextRoot Ventures";
const description =
  "One-on-one real estate investing coaching for first-time investors: market selection, rental underwriting, DSCR and conventional financing, and property management from an active operator.";

const faqs: FaqItem[] = [
  {
    q: "What does a real estate investing consultant do?",
    a: "A real estate investing consultant walks you through buying your first investment property with someone who has done it: setting goals and budget, choosing a market, underwriting deals, lining up financing, and deciding how the property will be managed.",
  },
  {
    q: "Who is this coaching for?",
    a: "First-time and early-stage rental property investors who want a candid, numbers-first walkthrough from an active operator rather than a course or a sales pitch.",
  },
  {
    q: "What topics do you cover?",
    a: "Your first deal (goals, budget, realistic timeline), choosing a market and property type, underwriting with rent comps, cap rate, and cash flow, financing options including conventional loans, DSCR loans, and partnerships, and whether to self-manage or hire a property manager.",
  },
  {
    q: "What is a DSCR loan?",
    a: "A debt service coverage ratio (DSCR) loan is an investment property mortgage that qualifies mainly on the property's rental income compared with its debt payments, rather than on your personal income. It is one of several financing paths covered alongside conventional loans and partnerships.",
  },
  {
    q: "How is the coaching structured?",
    a: "It starts with a diagnostic of your goals and finances, then builds your market, buy box, and underwriting model, continues with live coaching through first offers and tenants, and ends with a documented plan you can repeat for the next property.",
  },
  {
    q: "Is this financial or investment advice?",
    a: "No. Charles shares his experience as an operator and teaches a process for evaluating deals. Work with a licensed lender, attorney, and tax professional on your specific situation.",
  },
];

export const Route = createFileRoute("/real-estate-investing-consultant")({
  head: () =>
    pageHead({
      title,
      description,
      path,
      keywords: [
        "real estate investing consultant",
        "real estate investment coach",
        "rental property coaching",
        "first rental property",
        "how to start investing in real estate",
        "rental property underwriting",
        "DSCR loan",
      ],
      jsonLd: [
        organizationEntity,
        personEntity,
        {
          "@type": "Service",
          "@id": `${SITE_URL}${path}#service`,
          name: "Real estate investing consulting",
          serviceType: "Real estate investment coaching",
          alternateName: ["Real estate investment coach", "Rental property coaching"],
          url: `${SITE_URL}${path}`,
          description,
          provider: { "@id": ORG_ID },
          brand: { "@id": ORG_ID },
          areaServed: { "@type": "Country", name: "United States" },
          audience: { "@type": "Audience", name: "First-time real estate investors" },
        },
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}${path}#webpage`,
          url: `${SITE_URL}${path}`,
          name: title,
          description,
          about: { "@id": `${SITE_URL}${path}#service` },
          author: { "@id": PERSON_ID },
        },
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Real Estate Investing Consultant", path },
        ]),
        faqPage(path, faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ServicePage
      eyebrow="Real estate investing consultant"
      h1="Real estate investing coaching for first-time investors"
      intro="Buy your first rental property with a numbers-first plan. Charles Hsieh is an active real estate operator who coaches new investors one on one, from first goals through first tenants."
      sections={[
        {
          heading: "Your first deal",
          bullets: [
            "Goals, budget, and a realistic timeline",
            "Choosing a market and property type that fits your life",
            "Building a buy box you can say no with",
          ],
        },
        {
          heading: "Underwriting rental properties",
          bullets: [
            "Rent comps and realistic operating expenses",
            "Cap rate, cash flow, and cash-on-cash return",
            "Deal breakers to catch before you make an offer",
          ],
        },
        {
          heading: "Financing your investment property",
          bullets: [
            "Conventional loans vs. DSCR loans",
            "Partnerships and how to structure them",
            "What lenders look for and how to prepare",
          ],
        },
        {
          heading: "Running year one",
          bullets: [
            "Self-managing vs. hiring a property manager",
            "Tenant screening and leasing",
            "Tracking portfolio P&L so you know what each property earns",
          ],
        },
      ]}
      faqs={faqs}
      related={{
        href: "/fractional-vp-of-sales",
        label: "Fractional VP of Sales",
        blurb:
          "Go-to-market leadership for seed to Series B founders from a sales leader who scaled Google products from $0 to $25M ARR.",
      }}
    />
  );
}

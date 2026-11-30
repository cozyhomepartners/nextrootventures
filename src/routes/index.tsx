import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Expertise } from "@/components/site/Expertise";
import { Process } from "@/components/site/Process";
import { Experience } from "@/components/site/Experience";
import { Testimonials } from "@/components/site/Testimonials";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import {
  ORG_ID,
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
  faqPage,
  organizationEntity,
  pageHead,
  personEntity,
  websiteEntity,
} from "@/lib/seo";

const title = "Fractional VP of Sales & Real Estate Consulting | NextRoot";
const description =
  "Charles Hsieh, ex-Google head of sales ($0 to $25M ARR), is a fractional VP of Sales and GTM consultant for seed to Series B founders, and coaches first-time real estate investors.";

const faqs: FaqItem[] = [
  {
    q: "What is NextRoot Ventures?",
    a: "NextRoot Ventures is Charles Hsieh's consulting practice. It offers fractional VP of Sales and go-to-market consulting for seed to Series B startups, and real estate investing coaching for first-time investors.",
  },
  {
    q: "Who is Charles Hsieh?",
    a: "Charles Hsieh is a San Francisco sales leader and the founder and COO of VibeDecision, an AI agentic platform for data analysts. He was Head of Sales for Hire by Google ($0 to $25M ARR) and Google Workspace Essentials ($0 to $8M ARR), VP of Sales and Product at Blind ($0 to $6M ARR), and a three-time President's Club winner at LinkedIn.",
  },
  {
    q: "What does a fractional VP of Sales do for a startup?",
    a: "A fractional VP of Sales leads go-to-market part time: defining the ICP, building the sales playbook, setting pricing and packaging, installing pipeline and forecasting, and hiring the first sales team, before the company commits to a full-time sales executive.",
  },
  {
    q: "Can you help me buy my first rental property?",
    a: "Yes. Real estate coaching covers goals and budget, choosing a market, underwriting rent comps, cap rate and cash flow, conventional and DSCR financing, and deciding whether to self-manage or hire a property manager.",
  },
  {
    q: "How do I start working with Charles?",
    a: "Book a free 30-minute consultation through the Calendly link on this page to talk through your goals and whether an engagement is the right fit.",
  },
];

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/",
      keywords: [
        "fractional VP of sales",
        "fractional sales leader",
        "GTM consultant",
        "startup sales consultant",
        "real estate investing consultant",
        "Charles Hsieh",
        "NextRoot Ventures",
      ],
      jsonLd: [
        websiteEntity,
        organizationEntity,
        personEntity,
        {
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: title,
          description,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORG_ID },
          mainEntity: { "@id": PERSON_ID },
          dateModified: "2026-11-26",
        },
        faqPage("/", faqs),
      ],
    }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Expertise />
        <Process />
        <Testimonials />
        <Experience />
        <Faq items={faqs} />
      </main>
      <Footer />
    </div>
  );
}

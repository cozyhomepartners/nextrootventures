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

const path = "/fractional-vp-of-sales";
const title = "Fractional VP of Sales for Startups | Charles Hsieh";
const description =
  "Hire a fractional VP of Sales who scaled Google products from $0 to $25M ARR. GTM playbooks, pricing, founder-led sales handoff, and first sales hires for seed to Series B.";

const faqs: FaqItem[] = [
  {
    q: "What is a fractional VP of Sales?",
    a: "A fractional VP of Sales is an experienced sales executive who leads your go-to-market part time. You get the playbook, pipeline discipline, pricing, and hiring judgment of a seasoned sales leader without the cost and risk of a full-time executive hire before the motion is proven.",
  },
  {
    q: "When should a startup hire a fractional VP of Sales instead of a full-time one?",
    a: "Usually between seed and Series B: the founder is still closing most deals, there is early traction but no repeatable process, and hiring a full-time VP of Sales feels premature. A fractional leader builds the motion and documents it, so your first full-time sales leader inherits a working system.",
  },
  {
    q: "What does Charles Hsieh do as a fractional sales leader?",
    a: "He defines your ICP, builds outbound, discovery, and demo scripts, turns founder-led sales into a documented playbook, sets pricing and packaging, sets up pipeline and forecasting, and helps hire and ramp the AEs, SDRs, and sales leaders who take over.",
  },
  {
    q: "What results has Charles delivered?",
    a: "At Google he took Hire by Google from $0 to $25M ARR and 3,000+ customers, and grew Google Workspace Essentials from $0 to $8M ARR. At Blind he built new SaaS and ads products from $0 to $6M ARR with logos including Rivian, Amazon, Chewy, and Salesforce. At Switchboard Software his team closed $4M in total ARR in 2022.",
  },
  {
    q: "How does a fractional sales engagement run?",
    a: "Four phases: a diagnostic inside your real numbers that ends in a written plan; a build phase that installs your sales motion, pricing, and metrics; executing together through first hires and key deals; and a hand-off with a documented playbook your team can run without him.",
  },
  {
    q: "How do I get started?",
    a: "Book a free 30-minute consultation. You will walk through your current pipeline, team, and goals, and leave with an honest view of whether fractional sales leadership is the right next step.",
  },
];

export const Route = createFileRoute("/fractional-vp-of-sales")({
  head: () =>
    pageHead({
      title,
      description,
      path,
      keywords: [
        "fractional VP of sales",
        "fractional sales leader",
        "fractional CRO",
        "fractional head of sales",
        "startup sales consultant",
        "go-to-market consultant",
        "GTM consulting",
        "sales playbook consultant",
        "founder-led sales",
      ],
      jsonLd: [
        organizationEntity,
        personEntity,
        {
          "@type": "Service",
          "@id": `${SITE_URL}${path}#service`,
          name: "Fractional VP of Sales and go-to-market consulting",
          serviceType: "Fractional sales leadership",
          alternateName: ["Fractional CRO", "Fractional head of sales", "GTM consulting"],
          url: `${SITE_URL}${path}`,
          description,
          provider: { "@id": ORG_ID },
          brand: { "@id": ORG_ID },
          areaServed: { "@type": "Country", name: "United States" },
          audience: { "@type": "BusinessAudience", name: "Seed to Series B B2B startup founders" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Fractional sales leadership",
            itemListElement: [
              "First revenue from zero: ICP, outbound, discovery and demo scripts",
              "Founder-led sales turned into a documented playbook",
              "Pricing and packaging",
              "Sales hiring and ramping",
              "Pipeline, forecasting, comp, and territory reset",
            ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
          },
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
          { name: "Fractional VP of Sales", path },
        ]),
        faqPage(path, faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ServicePage
      eyebrow="Fractional VP of Sales"
      h1="Fractional VP of Sales for seed to Series B startups"
      intro="Get a proven sales leader before you hire a full-time one. Charles Hsieh has taken three products from $0 to multimillion-dollar ARR at Google and Blind, and now installs that go-to-market motion for founders."
      proof={[
        { stat: "$0 → $25M", label: "ARR for Hire by Google in three years" },
        { stat: "$0 → $8M", label: "ARR for Google Workspace Essentials" },
        { stat: "$0 → $6M", label: "ARR for new SaaS and ads products at Blind" },
        { stat: "3× President's Club", label: "LinkedIn, up to 179% of quota" },
      ]}
      sections={[
        {
          heading: "Who fractional sales leadership is for",
          body: "B2B founders who are still the best closer on the team, have early customers, and need a repeatable sales process before committing to a full-time VP of Sales or CRO.",
          bullets: [
            "Founder-led sales that will not scale past the founder",
            "Early traction but no documented playbook",
            "First AE or SDR hires that are not ramping",
            "Pipeline and forecasts nobody trusts",
          ],
        },
        {
          heading: "What you get",
          bullets: [
            "First revenue from zero: ICP, outbound, discovery and demo scripts",
            "Founder-led sales turned into a documented sales playbook",
            "Pricing and packaging that lift deal size and win rate",
            "Hiring and ramping the AEs, SDRs, and leaders who take over",
            "Stalled growth reset: pipeline, forecasting, comp, territories",
          ],
        },
        {
          heading: "How the engagement runs",
          bullets: [
            "Diagnostic: working sessions in your real numbers, ending in a written plan",
            "Build: install the sales motion, pricing, and metrics",
            "Execute together: live coaching through first hires and key deals",
            "Hand off: a documented playbook your team runs without me",
          ],
        },
        {
          heading: "Why Charles",
          body: "Charles started as an engineer, then spent nearly two decades in enterprise sales and sales leadership. He was the first sales rep on Hire by Google and became its global head of sales, led 50-person global teams, and is now co-founder and COO of VibeDecision, an AI agentic platform for data analysts. Founders at GrowingIO, Byteboard, and Zabal Media credit him with the playbooks and hires that scaled their revenue.",
        },
      ]}
      faqs={faqs}
      related={{
        href: "/real-estate-investing-consultant",
        label: "Real estate investing consulting",
        blurb:
          "Numbers-first coaching for first-time rental property investors from an active operator.",
      }}
    />
  );
}

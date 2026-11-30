import { useState } from "react";
import { Mail } from "lucide-react";
import { CALENDLY } from "./Header";

const tracks = [
  {
    id: "gtm",
    tab: "Fractional VP of Sales & GTM",
    short: "Sales & GTM",
    title: "Fractional VP of Sales & GTM consulting",
    href: "/fractional-vp-of-sales",
    intro: "For seed to Series B founders who need a working sales motion before hiring a full-time VP of Sales.",
    items: [
      "First revenue: ICP, outbound, discovery and demo scripts",
      "Founder-led sales turned into a written playbook",
      "Pricing and packaging that raise deal size and win rate",
      "Hiring and ramping the AEs, SDRs, and leaders who take over",
      "Stalled growth reset: pipeline, forecasting, comp, territories",
    ],
  },
  {
    id: "real-estate",
    tab: "Real estate investing",
    short: "Real estate",
    title: "Real estate investing consulting",
    href: "/real-estate-investing-consultant",
    intro: "For first-time investors who want straight answers and real numbers from an active investor.",
    items: [
      "Your first deal: goals, budget, timeline",
      "Picking a market and property type that fits your life",
      "Underwriting: rent comps, cap rate, cash flow, deal breakers",
      "Financing: conventional, DSCR, partnerships, lender criteria",
      "Self-manage or hire a property manager, and running year one",
    ],
  },
];

export function Expertise() {
  const [active, setActive] = useState("gtm");

  return (
    <section id="services" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <div role="tablist" aria-label="Services" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-rule">
          {tracks.map((t) => {
            const selected = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                  const i = tracks.findIndex((x) => x.id === t.id);
                  const next = tracks[(i + (e.key === "ArrowRight" ? 1 : tracks.length - 1)) % tracks.length]!;
                  setActive(next.id);
                  document.getElementById(`tab-${next.id}`)?.focus();
                }}
                className={`-mb-px border-b-2 pb-3 text-sm font-medium tracking-[0.16em] uppercase transition-colors md:text-base ${
                  selected ? "border-rust text-rust" : "border-transparent text-ink-soft hover:text-ink"
                }`}
              >
                <span className="sm:hidden">{t.short}</span>
                <span className="hidden sm:inline">{t.tab}</span>
              </button>
            );
          })}
        </div>

        {tracks.map((t) => (
          <div
            key={t.id}
            role="tabpanel"
            id={`panel-${t.id}`}
            aria-labelledby={`tab-${t.id}`}
            hidden={t.id !== active}
            className="mt-8"
          >
            <h2 className="text-lg font-semibold leading-[1.4] tracking-normal text-ink">
              <a href={t.href} className="hover:underline">
                {t.title}
              </a>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-ink-soft">{t.intro}</p>
            <ul className="mt-6 grid gap-x-12 gap-y-3 md:grid-cols-2">
              {t.items.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-ink">
                  <span className="text-rust">—</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                Free consultation
              </a>
              <a href={t.href} className="text-sm text-ink underline underline-offset-4">
                Learn more →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { Mail } from "lucide-react";
import { CALENDLY } from "./Header";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Faq, type FaqItem } from "./Faq";

export type ServiceSection = { heading: string; body?: string; bullets?: string[] };

type Props = {
  eyebrow: string;
  h1: string;
  intro: string;
  proof?: { stat: string; label: string }[];
  sections: ServiceSection[];
  faqs: FaqItem[];
  related: { href: string; label: string; blurb: string };
};

export function ServicePage({ eyebrow, h1, intro, proof, sections, faqs, related }: Props) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-14">
            <nav
              aria-label="Breadcrumb"
              className="text-xs tracking-[0.14em] text-ink-soft uppercase"
            >
              <a href="/" className="hover:text-ink">
                Home
              </a>
              <span className="mx-2">/</span>
              <span>{eyebrow}</span>
            </nav>
            <h1 className="mt-5 max-w-4xl text-ink">{h1}</h1>
            <p className="mt-5 max-w-3xl text-lg font-medium text-ink-soft">{intro}</p>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Book a free consultation
            </a>
            {proof && (
              <dl className="mt-10 grid gap-6 border-t border-rule pt-6 sm:grid-cols-2 md:grid-cols-4">
                {proof.map((p) => (
                  <div key={p.label}>
                    <dt className="sr-only">{p.label}</dt>
                    <dd className="text-2xl font-semibold text-ink">{p.stat}</dd>
                    <dd className="mt-1 text-sm text-ink-soft">{p.label}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        <section className="border-b border-rule">
          <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-6 py-10 md:grid-cols-2 md:px-10">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="text-lg font-semibold leading-[1.4] tracking-normal text-ink">
                  {s.heading}
                </h2>
                {s.body && <p className="mt-3 text-sm text-ink-soft">{s.body}</p>}
                {s.bullets && (
                  <ul className="mt-4 space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm text-ink">
                        <span className="text-rust">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <Faq items={faqs} />

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
            <h2 className="eyebrow-muted">Also from NextRoot Ventures</h2>
            <a href={related.href} className="group mt-4 block max-w-2xl">
              <p className="text-lg font-semibold text-ink group-hover:underline">
                {related.label} →
              </p>
              <p className="mt-2 text-sm text-ink-soft">{related.blurb}</p>
            </a>
            <p className="mt-6 text-sm text-ink-soft">
              See Charles's full track record on the{" "}
              <a href="/#experience" className="text-ink underline">
                experience section
              </a>{" "}
              and what founders say in the{" "}
              <a href="/#testimonials" className="text-ink underline">
                testimonials
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

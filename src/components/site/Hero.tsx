import { Mail } from "lucide-react";
import { CALENDLY, LINKEDIN } from "./Header";
import family from "@/assets/family.jpg.asset.json";

export function Hero() {
  return (
    <section id="top" className="border-b border-rule">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-8 md:grid-cols-[1fr_auto] md:px-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <p className="eyebrow-muted">Fractional VP of Sales · Real estate investing consultant</p>
          <h1 className="mt-4 max-w-[34rem] text-ink">Build revenue. Build roots.</h1>
          <p className="mt-5 max-w-2xl text-lg font-medium text-ink-soft">
            Charles Hsieh's practice: fractional sales and go-to-market leadership for seed to Series B
            founders, from the ex-Google head of sales who scaled products from $0 to $25M ARR, and
            hands-on coaching for new real estate investors.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={CALENDLY}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Free consultation
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-rule px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div className="w-full max-w-[280px] justify-self-center border border-rule md:max-w-[260px] md:justify-self-end lg:max-w-[320px]">
          <img
            src={family.url}
            alt="Charles Hsieh, fractional VP of Sales, with his wife and two children outdoors"
            width={640}
            height={800}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
          <p className="border-t border-rule px-3 py-2 text-[0.7rem] tracking-[0.14em] text-ink-soft uppercase">
            Husband, father of two, San Francisco
          </p>
        </div>
      </div>
    </section>
  );
}

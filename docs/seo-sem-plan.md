# NextRoot Ventures: SEO and SEM plan

Updated 2026-11-26.

## What changed on the site

| Area | Change |
| --- | --- |
| Landing pages | New `/fractional-vp-of-sales` and `/real-estate-investing-consultant`, each with its own H1, title, description, canonical, FAQ, and internal links. A one-page site can only rank for one intent; these give each service its own page to rank for. |
| Homepage | Keyword-bearing title, eyebrow, and intro ("fractional VP of Sales", "ex-Google head of sales", "$0 to $25M ARR"); service headings now link to their pages; FAQ section added. |
| Structured data | Shared `ProfessionalService`, `Person` (jobs, alumni, `knowsAbout`, `sameAs`), `WebSite`, `ProfilePage`, `Service`, `BreadcrumbList`, `FAQPage`. Defined once in `src/lib/seo.ts`. |
| Social sharing | 1200×630 `og-image.png` plus `og:image` and `twitter:image` on every page. Links shared on LinkedIn, Slack, and iMessage now show a card. |
| Crawling | Sitemap lists all three pages with `lastmod`; `robots` meta allows large image previews and full snippets; `llms.txt` summarizes the practice for AI search (ChatGPT, Perplexity, Google AI Overviews). |
| Performance | Hero image has dimensions and `fetchpriority="high"` (better LCP, no layout shift); logo has dimensions. |
| Navigation | Header links to both service pages; switches to the mobile menu below 1024px so the longer labels fit. |

## After deploying: do these in Google Search Console

1. **Sitemaps** → resubmit `https://nextrootventures.com/sitemap.xml`.
2. **URL Inspection** → request indexing for `/`, `/fractional-vp-of-sales`, and `/real-estate-investing-consultant`.
3. Check [Rich Results Test](https://search.google.com/test/rich-results) on each URL.
4. Also add the site in [Bing Webmaster Tools](https://www.bing.com/webmasters) (import from GSC in one click). Bing feeds ChatGPT search and Copilot.

## Off-site work (biggest remaining lever)

Rankings for a new consulting site come mostly from links and mentions. In priority order:

1. **LinkedIn**: set the website field on your profile to `https://nextrootventures.com/fractional-vp-of-sales`, and add "Fractional VP of Sales" to your headline.
2. **charleshsieh.com, Cozy Home Partners, Roofolio**: link to nextrootventures.com with descriptive anchor text ("fractional VP of Sales").
3. **Testimonial founders** (GrowingIO, Byteboard, Zabal Media, Pathrise): ask for a link from their site or a LinkedIn recommendation that names the service.
4. **Directories**: Google Business Profile (as a service-area business, San Francisco), Clutch, and fractional-executive marketplaces (e.g. Go Fractional, Chief Outsiders-style networks).
5. **Content**: one post a month on the service pages' topics, e.g. "When to hire a fractional VP of Sales vs. a full-time one", "How to hand off founder-led sales", "DSCR vs. conventional loans for your first rental". Each targets a question searchers actually type and links to the matching service page.

## SEM (Google Ads) starter plan

Start with sales leadership only: higher deal value, and the strongest fit for your proof points. Hold real estate until sales campaigns show cost per booked call.

**Campaign:** Search only (turn off Display Network and Search Partners), United States, English, Maximize Conversions once 15+ conversions are logged (Manual CPC or Maximize Clicks with a bid cap before that).

**Conversion:** a Calendly booking. Connect Calendly's Google Analytics 4 integration (or use a thank-you redirect) and import the booking event into Google Ads. Without this, the campaign can't optimize.

**Landing page:** `/fractional-vp-of-sales` for every ad group.

| Ad group | Keywords (phrase and exact match) |
| --- | --- |
| Fractional VP of Sales | "fractional vp of sales", "fractional vp sales", "part time vp of sales", "interim vp of sales" |
| Fractional CRO / head of sales | "fractional cro", "fractional chief revenue officer", "fractional head of sales", "fractional sales leader" |
| Startup GTM consulting | "startup sales consultant", "b2b sales consultant for startups", "go to market consultant", "gtm consulting" |
| Sales playbook / founder-led sales | "sales playbook consultant", "founder led sales help", "build a sales team for startup" |

**Negative keywords:** jobs, job, hiring, salary, career, resume, remote job, linkedin jobs, indeed, course, certification, template, free, pdf, salesforce admin, real estate (on this campaign).

**Responsive search ad headlines (≤30 chars):**
- Fractional VP of Sales
- Ex-Google Head of Sales
- Scaled $0 to $25M ARR
- For Seed to Series B Founders
- Build Your Sales Playbook
- Hire Your First AEs Right
- Book a Free 30-Min Call
- Before You Hire a Full-Time VP

**Descriptions (≤90 chars):**
- Fractional sales leadership from the leader who took Hire by Google from $0 to $25M ARR.
- ICP, playbook, pricing, pipeline, and first sales hires. Book a free consultation.

**Assets:** sitelinks to `/#testimonials`, `/#experience`, `/real-estate-investing-consultant`; callouts "Ex-Google", "3× President's Club", "Seed to Series B"; structured snippet "Services: Sales playbooks, Pricing, Sales hiring, Forecasting".

**Budget:** start small (for example $20–30/day) for 3–4 weeks, then judge on cost per booked call, not clicks. Check the Search Terms report weekly and add negatives.

**LinkedIn Ads** often fit this audience better than Google: target Founder/CEO/Co-founder titles at 11–200-employee software companies, with a Lead Gen Form or a link to `/fractional-vp-of-sales`.

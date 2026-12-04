export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p: string) => `${basePath}${p}`;

// Single source of truth. The homepage, project pages, contact page,
// CV PDF, JSON-LD and llms.txt are all generated from this file.
// Edit here, run `npm run build`, and everything stays in sync.

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://kagisomodika.github.io',
  name: 'Kagiso Modika',
  alias: 'Kay Gee',
  title: 'Kagiso Modika — Web Developer, Founder & Team Lead',
  description:
    'Kagiso Modika is a Johannesburg web developer and founder of Briggi Tech. He builds WordPress, React and Next.js sites and systems, runs their servers, and makes them visible on Google and in AI answers.',
  location: 'Midrand, Johannesburg, South Africa',
  cvPath: '/kagiso-modika-cv.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kagisomodika/' },
    { label: 'GitHub', href: 'https://github.com/KagisoModika' }
  ],
  business: { name: 'KASIG (Pty) Ltd t/a Briggi Tech', site: 'https://www.briggitech.co.za', location: 'Midrand, Johannesburg' },
  github: { user: 'KagisoModika', fallbackContributions: 238, fallbackRepos: 22 }
};

export const hero = {
  eyebrow: 'Developer · Founder · Team lead',
  headline: ['Websites', 'That Get', 'Found.'],
  intro:
    'I build on WordPress, React, Next.js and Razor Pages, run my own servers, and make sites show up on Google and in AI answers. Johannesburg-based.'
};


export const stats = [
  { n: '10', l: 'years running Briggi Tech', highlight: false },
  { n: '40+', l: 'leads from AI answers since the rebrand (my estimate)', highlight: true },
  { n: '803', l: 'of 833 products approved in Google Merchant Center', highlight: false },
  { n: '15+', l: 'people led on Census 2022', highlight: false },
  { n: '13', l: 'regional Syspro websites built and run', highlight: false },
  { n: '238', l: 'GitHub contributions this year', highlight: false }
];

export const about = [
  'I started building WordPress sites for clients and registered Briggi Tech in 2016. Ten years later it runs five divisions: e-commerce, web and design, print, government tenders and logistics. I still do the building myself.',
  "By day I'm a Specialist Web Developer in Syspro's Channel Marketing team. I rebranded the Partner Portal to the new Syspro brand, and I'm now leading the redesign of Syspro's partner experience inside one portal for customers, partners and staff, from wireframes to the Razor Pages build. After hours I build Sorora, a business management system South African SMEs run their quotes, invoices, cashflow, stock and payroll on.",
  "Most people know me as Kay Gee. I work AI-first: I direct, review and approve, and tools like Claude do a lot of the heavy lifting. I care about three things: sites that load fast, systems that don't break, and work that shows up in the numbers."
];

export type Job = { company: string; tab: string; role: string; dates: string; place: string; points: string[] };

export const jobs: Job[] = [
  {
    company: 'Syspro', tab: 'Syspro', role: 'Specialist: Web Developer', dates: 'Sept 2025 — Present', place: 'Channel Marketing · Johannesburg',
    points: [
      "Lead the UX/UI redesign of the Partner Pro experience as Syspro merges its customer and partner portals into one Syspro Portal: grayscale wireframes, brand colour pass, then the ASP.NET Razor Pages build.",
      'Rebranded the Partner Pro portal on ZINFI to the new Syspro brand (live January 2026, about 120 partners): every page and graphic designed and built by me.',
      'Guide the move of partner assets from ZINFI to Canto, and hand finished pages to the Portal team to publish.'
    ]
  },
  {
    company: 'Syspro', tab: 'Syspro, Digital Marketing', role: 'Web Designer', dates: 'May 2023 — Aug 2025', place: 'Digital Marketing · Johannesburg',
    points: [
      'Designed, built and maintained 13 regional Syspro websites, mostly WordPress (US, Canada, UK, EU, Kenya, South Africa, Australia, Asia, Singapore, Philippines, Malaysia, Thailand, Indonesia), since merged into www.syspro.com.',
      'UX/UI and front end of the old Customer Portal (HTML, CSS).',
      'Monthly HubSpot mailers, partner and general campaigns in HubSpot and ZINFI, bi-weekly blogs, and banners, web images and infographics.'
    ]
  },
  {
    company: 'Briggi Tech', tab: 'Briggi Tech', role: 'Founder & Managing Director', dates: '2016 — Present', place: 'Midrand',
    points: [
      'Run five divisions: e-commerce, web & design, print & branding, government tenders and logistics.',
      'Relaunched briggitech.co.za in November 2026: 186 categories cut to 11 sections, ~820 products rewritten, mobile PageSpeed 73 → 93.',
      'Got the store back into Google Merchant Center after a suspension: 803 of 833 products approved.'
    ]
  },
  {
    company: 'Stats SA', tab: 'Stats SA', role: 'FOO — Census 2022', dates: 'Nov 2021 — May 2022', place: 'Polokwane & Cape Town',
    points: [
      'Led 10 direct reports, each running a team of 5–8 fieldworkers.',
      'Planned coverage, tracked progress daily and solved problems in the field across two cities.',
      'Kept data quality and deadlines on track in a national, time-boxed operation.'
    ]
  },
  {
    company: 'Jetline', tab: 'Jetline', role: 'Graphic Designer', dates: 'Oct 2018 — Dec 2020', place: 'Polokwane',
    points: ['Designed digital and print assets for corporate clients.', 'Led brand refreshes and identity updates under tight deadlines.']
  }
];

export type Img = { src: string; alt: string; caption: string; w: number; h: number; layout?: 'full' | 'half' | 'phone'; badge?: string };
export type Section = { heading: string; body?: string[]; bullets?: string[]; images?: Img[] };
export type Project = {
  slug: string; no: string; kind: string; title: string; summary: string; did: string[]; stack: string[];
  role: string; period: string; url?: string; image?: Img; client?: boolean;
  // draft: project page is written but not published (e.g. waiting for employer sign-off).
  // Its images live in private/held-images, outside the public folder and the repo.
  draft?: boolean;
  caseStudy?: { lede: string; note?: string; facts: { label: string; value: string }[]; hero?: Img; sections: Section[]; results: { n: string; l: string }[]; resultsNote?: string; next?: string[] };
};

const bt = (f: string, w: number, h: number, alt: string, caption: string, layout: Img['layout'] = 'full'): Img => ({ src: `/images/work/briggi-tech/${f}.webp`, w, h, alt, caption, layout });
const cl = (f: string, w: number, h: number, alt: string, caption: string, layout: Img['layout'] = 'full'): Img => ({ src: `/images/work/clients/${f}.webp`, w, h, alt, caption, layout });
const so = (f: string, w: number, h: number, alt: string, caption: string, layout: Img['layout'] = 'full'): Img => ({ src: `/images/work/sorora/${f}.webp`, w, h, alt, caption, layout });

export const projects: Project[] = [
  {
    slug: 'briggi-tech', no: '01', kind: 'Founder · E-commerce · SEO & AEO', title: 'Briggi Tech', role: 'Founder, lead and approver', period: '2016 — Present',
    url: 'https://www.briggitech.co.za',
    summary: 'My own tech store and test lab. In November 2026 I relaunched it: a new shop structure, ~820 rewritten products, FAQ schema for AI answers, and a site that went from PageSpeed 73 to 93 on mobile.',
    did: [
      '186 messy categories cut to 11 sections and 78 sub-categories; new home, shop and product pages.',
      'Back into Google Merchant Center after a suspension: 803 of 833 products approved.'
    ],
    stack: ['WooCommerce', 'WordPress', 'Yoast', 'JSON-LD', 'Cloudflare', 'Search Console', 'Merchant Center'],
    image: bt('home-desktop-hero', 1470, 771, 'Briggi Tech home page after the November 2026 relaunch', 'Relaunched home page, live 21 November 2026.'),
    caseStudy: {
      lede: 'Briggi Tech is the company I registered in 2016 and still run. In November 2026 I relaunched the online store from the structure up, using AI-assisted delivery that I led, directed and approved.',
      facts: [
        { label: 'Role', value: 'Founder; led, directed and approved the work' },
        { label: 'Relaunch', value: '13 Nov – 1 Dec 2026' },
        { label: 'Store', value: '945 published products, 849 in stock (1 Dec 2026)' },
        { label: 'Brand', value: 'Navy #0F2531, Teal #179187, Lato' }
      ],
      hero: bt('home-desktop-hero', 1470, 771, 'Briggi Tech home page after the November 2026 relaunch', 'Relaunched home page (live 21 Nov 2026): one clear promise, search-first header, category bar.'),
      sections: [
        {
          heading: 'The problem',
          body: [
            'After a late-2025 rebrand, the store still had 186 messy categories, and 117 of the 395 visible products sat in the wrong one. Product pages were inconsistent and thin.',
            'In June 2026 Google Merchant Center suspended the account for misrepresentation after a manual review. A scraper was making about 200,000 requests a day and taking the site down. And the site had quietly stopped sending email, probably order emails included.'
          ]
        },
        {
          heading: 'What I decided',
          bullets: [
            'Fix the structure before the content: 11 top-level sections and 78 sub-categories, so people, Google and AI tools can all tell what the store sells.',
            'Rewrite products to one strict format, and hold back anything without a passing image rather than publish it badly.',
            'Write buying guides and FAQs as answers to real buyer questions, and mark them up so AI tools can read them.',
            'Clean up hard: 1,934 old drafts and 6,207 never-sold products with no supplier stock moved to Trash.',
            'Be honest about results. Search impressions are moving; clicks are not yet.'
          ]
        },
        {
          heading: 'A shop you can find things in',
          body: ['New shop and product pages went live on 18 November with filters for category, brand, price and specs, instant search, an "All categories" mega menu and a Buy now button. A new home page and footer followed on 21 November.'],
          images: [
            bt('mega-menu', 1470, 771, 'All categories mega menu with 11 sections', '186 messy categories cut down to 11 sections and 78 sub-categories.'),
            bt('category-filters-and-cards', 1470, 771, 'Category page with brand, graphics and OS filters', 'Filters built from the rewritten spec attributes.', 'half'),
            bt('home-top-deals', 1470, 771, 'Top deals row on the home page', '"Top deals" picks the biggest rand saving in each category automatically.', 'half'),
            bt('mobile-home-product-category', 1470, 771, 'Home, product and category pages on a phone', 'Home, product and category pages on a phone.')
          ]
        },
        {
          heading: 'Products in one format',
          body: ['About 820 published products were redone between 13 November and 1 December 2026, through a custom importer that shows every rewrite and flags weak images before anything goes live.'],
          bullets: [
            'Titles of about 70 characters: brand, range, model, key specs. One clean brand and one sub-category per product.',
            'Spec attributes by product type, which feed the shop filters. 4–6 bullets plus a long description with H2/H3 headings.',
            'A unique SEO title, meta description, focus keyphrase and breadcrumb title on every product.',
            'Images at 1200 × 1200, white background, WebP, 150 KB or less. No passing image, no publish.',
            'Duplicate brands merged, such as 131 "HPIC" products folded into HP.'
          ],
          images: [
            bt('product-page-top', 1470, 771, 'Rewritten product page', 'A rewritten product: brand, model and key specs in the title, 4–6 bullets, a clean 1200 px image.', 'half'),
            bt('product-import-review-screen', 1310, 739, 'Custom product import review screen', 'Custom import tool: every rewrite is reviewed and weak images are flagged before publishing.', 'half')
          ]
        },
        {
          heading: 'Written for AI answers',
          body: [
            'Buying guides and FAQs now sit under the products on 54 sub-categories and 15 brands, with FAQPage structured data on brand and category pages (live 1 December 2026). Google only shows FAQ snippets for a few kinds of sites, so this markup is aimed at AI answers and other crawlers.',
            'My own estimate is over 40 leads, mostly requests for quotes, since the late-2025 rebrand came from AI suggestions, after working on ChatGPT visibility through content rewrites and schema.'
          ],
          images: [
            bt('category-guide-and-faq', 1470, 771, 'Buying guide and FAQ on a category page', 'Buying guide and FAQ under the products.', 'half'),
            bt('faqpage-json-ld', 1470, 771, 'FAQPage JSON-LD on a category page', 'FAQPage structured data on a category page.', 'half')
          ]
        },
        {
          heading: 'Technical SEO fixes',
          bullets: [
            'Removed a canonical tag that pointed 2,244 product pages at syntech.co.za, so Google had been treating the supplier\'s pages as the originals.',
            '301 redirects send deleted product URLs to the closest category with stock. 110 of the top 150 pages by impressions had broken after the clean-up.',
            'Filtered shop URLs set to noindex; sitemap resubmitted on 22 November 2026; SEO titles and intros for brand pages and 38 categories.'
          ]
        },
        {
          heading: 'Back in Google Shopping',
          body: ['After the June suspension I added Terms and Conditions, a Shipping and Delivery policy, and business details to the site, then submitted a final review on 24 November. The suspension was cleared by 1 December, and the redone products were sent back to Google with zero errors.'],
          images: [bt('merchant-center-overview', 1040, 455, 'Google Merchant Center overview', 'Merchant Center, 3 Dec 2026: 803 of 833 products approved, up from none a week earlier.')]
        },
        {
          heading: 'Speed and stability',
          bullets: [
            'Moved from shared hosting to a VPS in mid-2026.',
            'Put the site behind Cloudflare on 23 November 2026 to stop the scraper outages.',
            'Fixed outgoing email with SMTP; the site had sent none before 21 November.',
            'Mobile PageSpeed on the home page went from 73 to 90 on 21 November, and layout shift from 0.352 to 0.019.'
          ],
          images: [
            bt('pagespeed-mobile-93', 960, 615, 'PageSpeed Insights mobile scores', 'PageSpeed mobile, 3 Dec 2026: Performance 93, SEO 100, Best Practices 100.', 'half'),
            bt('cloudflare-7-days-requests', 1120, 403, 'Cloudflare requests over 7 days', 'Cloudflare, 7 days: 1.03M of 1.58M requests stopped before reaching the server.', 'half')
          ]
        }
      ],
      results: [
        { n: '73 → 93', l: 'mobile PageSpeed, home page' },
        { n: '803 / 833', l: 'products approved in Merchant Center' },
        { n: '~820', l: 'products rewritten in under three weeks' },
        { n: '1.03M', l: 'bot requests stopped in 7 days' }
      ],
      resultsNote: 'Search Console: impressions in the last 28 days are up about 70% on the 22 Oct – 19 Nov period (5,390 vs 3,165), but clicks are flat at 26. It is early movement, not a win yet.',
      next: ['Fix the last 17 Merchant Center items blocked by image size or page availability.', 'Watch whether rising impressions turn into clicks over the next quarter.', 'Count AI-sourced leads properly by asking every new customer how they found us.']
    }
  },
  {
    slug: 'syspro-portal', no: '02', kind: 'Syspro · Channel Marketing · UX/UI & build', title: 'Syspro Partner Pro', role: 'UX/UI lead and developer', period: '2025 — Present',
    summary: 'Syspro is merging its customer and partner portals into one Syspro Portal. I rebranded the current Partner Pro portal and I lead the redesign of the partner experience, from wireframes to the Razor Pages build.',
    did: [
      'Rebranded the Partner Pro portal on ZINFI to the new Syspro brand, live January 2026 for about 120 partners.',
      'Leading the UX/UI and Razor Pages build of the partner side of Syspro\'s new unified portal. Full project page to follow.'
    ],
    stack: ['ASP.NET Razor Pages', '.NET', 'Figma', 'HubSpot', 'Canto', 'ZINFI'],
    image: { src: '/images/work/syspro/portal-peek.webp', w: 1200, h: 600, alt: 'Partner Pro onboarding page in dark mode, design preview', caption: 'Sneak peek: Partner Pro onboarding, design preview with sandbox data.', layout: 'full', badge: 'Sneak peek · design preview' },
    draft: true // held until Syspro signs off; write-up in private/syspro-case-study.draft.txt
  },
  {
    slug: 'sorora', no: '03', kind: 'SaaS · Founder & sole developer', title: 'Sorora', role: 'Founder, designer and developer', period: '2026 — Present', url: 'https://sorora.co.za',
    summary: 'A business management system for South African SMEs: quotes, invoices, payments, cashflow, stock across branches, a point of sale and SARS-ready payroll, in one login. Live with paying clients.',
    did: [
      'Built around SA realities: VAT-inclusive pricing, PAYE/UIF/SDL payroll, multi-branch stock, POPIA-aware roles.',
      'Running a gas distributor with 5 branches; a butchery is piloting sold-by-weight selling and cashier logins.'
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Node.js / Express', 'MariaDB', 'Nginx', 'PM2', 'PayFast', 'Resend'],
    image: so('dashboard-trend', 1470, 766, 'Sorora dashboard with a six-month trend chart', 'Six months of revenue against expenses at a glance.'),
    caseStudy: {
      lede: 'Sorora is a multi-tenant business management platform for South African SMEs. I designed, built, deployed and run it as a solo founder-developer. It is live at app.sorora.co.za with paying clients, and marketed at sorora.co.za.',
      note: 'App screenshots use fictional demo data from a staging environment.',
      facts: [
        { label: 'Role', value: 'Founder, designer, developer, operator' },
        { label: 'Product', value: 'Multi-tenant SaaS for SA SMEs' },
        { label: 'Live clients', value: 'Gas/LPG distributor (5 branches); butchery pilot' },
        { label: 'Sites', value: 'app.sorora.co.za · sorora.co.za' }
      ],
      hero: so('dashboard-trend', 1470, 766, 'Sorora dashboard', 'Six months of revenue against expenses at a glance.'),
      sections: [
        {
          heading: 'The problem',
          body: [
            'South African SMEs juggle separate tools, or spreadsheets, for invoicing, the till, stock and payroll, with no single view of money owed, stock on hand or cash in.',
            'Generic tools handle local rules badly: VAT-inclusive shelf prices, SARS PAYE brackets and rebates, UIF and SDL. Multi-branch businesses need stock to move between sites with an audit trail. And industries like LPG and butchery have workflows that off-the-shelf software ignores.'
          ]
        },
        {
          heading: 'Decisions that shaped it',
          bullets: [
            'One codebase serving many businesses, with every query scoped to the organisation so tenants\' data stays apart.',
            'VAT-inclusive pricing as a per-product flag, with one line calculation on the server mirrored exactly in the POS, so till and invoice totals can never disagree.',
            'An industry flag instead of separate products: gas screens appear only for gas businesses.',
            'Six roles with tiered permissions; cost prices and staff payroll and banking details only for managers and up (POPIA).',
            'Trials end in read-only mode, never deletion.',
            'Self-serve CSV import removed after it caused duplicates for a client. Import became a guided service: safety over convenience.',
            'Client data is never changed on assumption. Sorora reports the facts; the client and their accountant decide.',
            'Marketing claims must match shipped code.'
          ]
        },
        {
          heading: 'Quotes to cash',
          body: ['Quotes, sales orders, invoices, credit notes, delivery notes and statements as branded PDFs, with email sending, recurring documents and automatic overdue reminders. Part-payments, customer credit, and Cash Flow, VAT, Debtors and P&L reports.'],
          images: [
            so('quote-builder', 1470, 766, 'Quote builder', 'Build a quote in minutes, with VAT worked out per line.', 'half'),
            so('invoices-list', 1310, 766, 'Invoice list with statuses', 'Drafts, sent, part-paid, overdue and paid at a glance.', 'half'),
            so('invoice-totals', 1470, 766, 'Invoice totals and balance due', 'VAT per line, amount paid and balance due on every invoice.', 'half'),
            so('cash-flow', 1470, 766, 'Monthly cash flow report', 'Monthly money in and out.', 'half'),
            so('customer-overview', 1470, 766, 'Customer account overview', 'Outstanding, overdue and credit limit per customer.', 'half'),
            so('customer-statement', 1470, 766, 'Customer statement', 'Statements by period, sent by email or WhatsApp.', 'half')
          ]
        },
        {
          heading: 'Point of sale and stock',
          body: ['A branch-aware till with cash-up, VAT-inclusive and sold-by-weight items, cashier PINs on top of a shared till login, and 58/80 mm thermal receipts. Stock covers suppliers, purchase orders, stocktakes, transfers between branches and morning low-stock alerts. Gas businesses also get cylinder filling from a bulk tank and cylinder deposit tracking.'],
          images: [
            so('pos-cart', 1470, 766, 'Point of sale cart with a weighed item', 'Branch-aware till with VAT-inclusive and sold-by-weight items.'),
            so('pos-weight', 1470, 766, 'Entering a weight at the till', 'Sell by weight: enter the kg and the price works itself out.', 'half'),
            so('receipt', 810, 880, 'Thermal receipt', 'Receipts print straight from the browser to a thermal printer.', 'half')
          ]
        },
        {
          heading: 'Payroll, the SARS way',
          body: ['A SARS 2025/26 PAYE engine with brackets, rebates and thresholds, plus UIF and SDL; payroll runs from draft to calculated to completed; branded payslip PDFs; an EMP201 summary; leave, recurring deductions and trip-based pay for drivers.']
        },
        {
          heading: 'Built and run by me',
          bullets: [
            'A pnpm monorepo: an Express REST API and a Next.js App Router web app, on MariaDB with numbered migrations (100 in production by November 2026).',
            'Server-side PDF rendering, and scheduled jobs (low stock, reminders, an end-of-day report) that run exactly once even across several API processes.',
            'Row locks inside transactions on stock and tank operations to prevent race conditions.',
            'A self-managed Linux server with Nginx, PM2 and SSL; staging-first releases, rollback copies and backups before any data fix; CI on every push.',
            'Security hardening: account lockout, single-use password resets, HTTPS with HSTS, key-only server access and role-based access.',
            'AI-assisted workflow: Claude Code edits locally, and I review every diff before committing and deploying.'
          ]
        },
        {
          heading: 'Hard problems I solved',
          bullets: [
            'VAT-inclusive lines flipped to VAT-on-top when an invoice was reopened. I traced it, fixed it per product, and tested create, reopen, edit and resave on staging first.',
            'Clients got reports and reminders twice because every API process ran the jobs. A database claim table now lets only one process win.',
            'An "apply credit" flow recorded money twice. I removed the double call, redefined "mark paid" as total paid to date, and corrected the data with a guarded, audited script after a backup.',
            'Timezone conversion shifted dates; fixed at the database client with a SAST date helper for every money write.',
            'Trial expiry only blocked four routes; replaced with one gate across every signed-in route.'
          ]
        },
        {
          heading: 'The marketing site',
          body: ['sorora.co.za is a Next.js site on Vercel with industry pages, a 10-section How-To Guide, launch pricing, and a contact form with spam protection. Before launch I audited every claim against the live code and removed features that weren\'t built and placeholder testimonials.'],
          images: [
            so('site-home', 1470, 766, 'Sorora marketing site home page', 'Public marketing site for South African SMEs.', 'half'),
            so('site-pricing', 1470, 766, 'Sorora pricing page', 'Launch pricing against standard rates.', 'half')
          ]
        }
      ],
      results: [
        { n: 'Live', l: 'with paying clients' },
        { n: '5', l: 'branches running on Sorora for one client' },
        { n: '~990', l: 'invoice lines on VAT-applicable products in about 10 weeks' },
        { n: '100', l: 'database migrations in production' }
      ],
      next: ['A payments rebuild around allocations, so part-payments, credits and voids are modelled exactly.', 'Cashier login rollout with the butchery pilot.']
    }
  },
  {
    slug: 'gaz-man', no: '04', kind: 'Client project · Rebuild · Local SEO', title: 'Gaz Man', role: 'Content, design, build, SEO and hosting', period: '2021 · rebuilt 2026', url: 'https://new.gazman.co.za', client: true,
    summary: 'A 24-hour LPG depot in Polokwane with a Mokopane branch. I built their first site in 2021, then rebuilt it from the copy up in 2026: one clear 24-hour message, a page per branch and a safety FAQ.',
    did: ['Copy first: researched the business and its Google reviews, and got the words approved before any design.', 'Fast static rebuild with 6 pages, schema markup and a location page for each branch.'],
    stack: ['HTML', 'CSS', 'Schema.org JSON-LD', 'cPanel', 'Google Business Profile'],
    image: cl('gazman-after-home-desktop', 1470, 771, 'Gaz Man home page after the rebuild', 'After: the 24-hour message and call button up front.'),
    caseStudy: {
      lede: 'Gaz Man is a 24-hour LPG gas depot in Polokwane, with a branch in Mokopane. I designed and built their first website in 2021. In November 2026 I rebuilt it, starting with the words.',
      note: 'The new site is on staging at new.gazman.co.za and moves to gazman.co.za once the last branch details are in.',
      facts: [
        { label: 'Client', value: 'Gaz Man, Polokwane & Mokopane' },
        { label: 'My role', value: 'Copy, design, build, SEO, hosting' },
        { label: 'Ongoing', value: 'I manage the Polokwane Google Business Profile' },
        { label: 'Status', value: 'On staging, Nov 2026' }
      ],
      hero: cl('gazman-after-home-desktop', 1470, 771, 'Gaz Man home page after the rebuild', 'After: "Out of gas? We\'re open." with the call button up front.'),
      sections: [
        {
          heading: 'The problem',
          body: ['The 2021 WordPress and WooCommerce site I first built for them had aged. The content was thin, it had an online ordering flow the client wasn\'t using, and the Google Business Profile had no website linked to it. A depot that never closes looked like any other shop.'],
          images: [cl('gazman-before-home-desktop', 1470, 771, 'The old Gaz Man home page', 'Before: an outdated WooCommerce build with thin content.')]
        },
        {
          heading: 'What I decided',
          bullets: [
            'Words before design: I researched the business and its Google reviews, then wrote a content draft for the client to approve.',
            'One action above everything. Gas runs out at night, so "open now" and the phone number come first.',
            'A page per branch, so each location can rank in local and AI search.',
            'Online ordering stays off until the client asks for it. No features nobody uses.',
            'A static build: fast on any phone, nothing to patch.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'Six pages: Home, Services, Polokwane, Mokopane, Gas Safety & FAQ, and Contact, with headings in sentence case.',
            'Schema.org markup and per-page titles and descriptions.',
            'A new.gazman.co.za staging subdomain on the client\'s cPanel, deployed with their original logo, favicon and product photos.'
          ],
          images: [
            cl('gazman-polokwane-page', 1470, 771, 'Gaz Man Polokwane page', 'One page per branch: Polokwane…', 'half'),
            cl('gazman-mokopane-page', 1470, 771, 'Gaz Man Mokopane page', '…and Mokopane, for local search.', 'half'),
            cl('gazman-safety-faq', 1470, 771, 'Gas Safety and FAQ page', 'Safety content that answers questions before customers call.', 'half'),
            cl('gazman-after-home-mobile', 470, 771, 'Gaz Man home page on a phone', 'Built mobile-first for customers on the go.', 'phone')
          ]
        }
      ],
      results: [
        { n: '6', l: 'pages, each with its own metadata' },
        { n: '2', l: 'branch pages for local search' },
        { n: '24/7', l: 'message and call button above the fold' },
        { n: '5 yrs', l: 'working with the client since 2021' }
      ],
      next: ['Move the new site to gazman.co.za.', 'Add the Mokopane address, WhatsApp number and branch photos.', 'Link the site to the Google Business Profile.']
    }
  }
];

export const skills = [
  { t: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js (App Router)', 'Tailwind CSS', 'Responsive & accessible builds'] },
  { t: 'Backend & data', items: ['ASP.NET Razor Pages', 'Node.js / Express', 'PHP', 'MariaDB / MySQL', 'REST APIs', 'PayFast', 'PDF generation'] },
  { t: 'WordPress', items: ['Custom plugins', 'Custom themes', 'WooCommerce', 'Elementor', 'Yoast', 'Plugin & update management'] },
  { t: 'Servers & hosting', items: ['Linux VPS', 'Nginx', 'PM2', 'Key-only SSH', 'Cloudflare', 'WHM / cPanel', 'DNS', 'Vercel', 'GitHub Actions'] },
  { t: 'Search & growth', items: ['SEO', 'AEO / GEO', 'JSON-LD schema', 'Search Console', 'Merchant Center', 'GA4', 'HubSpot', 'ZINFI', 'Canto'] },
  { t: 'Design', items: ['Figma', 'Photoshop', 'Illustrator', 'InDesign', 'CorelDRAW', 'Premiere Pro'] }
];

export const slides = [
  { tag: 'Leadership · Stats SA Census 2022', t: 'Led 10 team leads and their fieldworkers across two cities', d: 'As an FOO in Polokwane and Cape Town, I had 10 direct reports, each leading 5–8 fieldworkers, against a fixed national deadline.' },
  { tag: 'Ownership · Syspro Channel Marketing', t: 'Leading the Partner Pro redesign', d: 'Syspro is merging its customer and partner portals into one. I set the method (wireframes, colour pass, build), took each phase to the team for approval, guide the asset move to Canto, and hand finished pages to the Portal team.' },
  { tag: 'Brand · Syspro', t: 'Took the portal from SYSPRO to Syspro', d: 'Rebranded every page and graphic of the live Partner Pro portal to the new Syspro brand, launched January 2026 for about 120 partners.' },
  { tag: 'Global web · Syspro Digital Marketing', t: '13 regional websites, one brand', d: 'As Web Designer in Digital Marketing I built and ran 13 regional Syspro websites, worked on the old Customer Portal front end, and shipped monthly mailers, campaigns, bi-weekly blogs and graphics.' },
  { tag: 'Turnaround · Briggi Tech', t: 'Back into Google Shopping', d: 'After a Merchant Center suspension, I fixed the policies and business details, resubmitted, and got 803 of 833 products approved, while relaunching the whole store in under three weeks.' },
  { tag: 'Product · Sorora', t: 'Never block a sale', d: 'For till logins I chose PIN-based cashier sessions on top of a shared login, and made customer details optional with a warning: speed for the cashier, records when the customer agrees.' },
  { tag: 'Judgement · Sorora', t: 'Safety over convenience', d: 'When self-serve CSV import caused duplicates for a client, I removed it and made import a guided service. Client data is never changed on assumption.' },
  { tag: 'Client · Gaz Man', t: 'One action above everything', d: 'Gas runs out at night. So the redesign puts the phone number and an open-now badge first, and everything else second.' }
];

export const education = [
  { title: 'BSc Mathematical Sciences (Applied Mathematics & Computer Science)', place: 'UNISA', note: 'In progress' },
  { title: 'National Senior Certificate', place: 'Pax College', note: 'Mathematics (Distinction), English, Physical Science' }
];

// Add certifications here as they are completed; they flow into the CV automatically.
export const certifications: { title: string; issuer: string; year: string }[] = [];

export type Client = { slug: string; name: string; industry: string; year: string; url?: string; summary: string; did: string[]; stack: string[]; images: Img[]; result?: string };

// Featured client work (detailed).
export const clients: Client[] = [
  {
    slug: 'academicz-club', name: 'Academicz Club', industry: 'Online tutoring, Grade 7–12 · National', year: '2026', url: 'https://academiczclub.co.za',
    summary: 'A new business that needed a brand and a website from scratch. During content approval it pivoted from in-person tutoring in Polokwane to fully online across South Africa, and the site moved with it.',
    did: [
      'Full corporate identity: a pink-led palette (Fuchsia, Raspberry, Hot Pink, Charcoal Navy), Poppins and Inter, and a text wordmark.',
      'Content approval document with SEO metadata; caught errors in the client\'s tracked changes.',
      'Multi-page site, later extended with a Matric Rewrite page and an application form with conditional fields.',
      'Sitemap, EducationalOrganization schema, Open Graph tags, a Google Business Profile, and the domain set up and pointed to Netlify.'
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'Framer Motion', 'Formspree', 'Netlify'],
    result: 'The client confirmed everything was live and working in November 2026.',
    images: [
      cl('academicz-home-desktop', 1470, 771, 'Academicz Club home page', 'A brand built from scratch, with a pink-led CI.'),
      cl('academicz-matric-rewrite', 1470, 771, 'Matric Rewrite page', 'New service added after launch.', 'half'),
      cl('academicz-student-application-form', 1470, 771, 'Student application form', 'Conditional fields for Grade 7–12 versus rewrite candidates.', 'half'),
      cl('academicz-home-mobile', 470, 771, 'Academicz Club on a phone', 'Built for learners on phones.', 'phone')
    ]
  },
  {
    slug: 'the-dental-hub', name: 'The Dental Hub (Dr MV Sibuyi)', industry: 'Dental practice · Polokwane & Giyani', year: '2026', url: 'https://drsibuyi.co.za',
    summary: 'A two-branch practice site with online booking. In November 2026, with the client weighing a competing designer\'s proposal, I audited the site and designed a new concept that won.',
    did: [
      'Nine pages (Home, About, Services, Gallery, Patient FAQs, Tips, Locations, Book, Contact) plus POPIA and Privacy pages.',
      'Online booking with spam protection.',
      'Redesign built as 11 new home-page components, including a booking bar on the hero and branch cards with a live "open now" badge in SA time.',
      'Fixed mislabelled photos, balanced Polokwane and Giyani, and put real staff in the gallery.'
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'Framer Motion', 'Formspree', 'hCaptcha', 'Netlify'],
    images: [
      cl('dentalhub-home-hero', 1470, 771, 'The Dental Hub home page', 'Redesigned home page.'),
      cl('dentalhub-booking-bar', 1470, 771, 'Booking bar on the hero', 'Booking starts on the hero.', 'half'),
      cl('dentalhub-branch-cards', 1470, 771, 'Branch cards with open status', 'Live open/closed status in SA time.', 'half'),
      cl('dentalhub-people-gallery', 1470, 771, 'Team gallery', 'Real staff, not equipment shots.', 'half'),
      cl('dentalhub-booking-form', 1470, 771, 'Appointment request form', 'Bookings with spam protection.', 'half')
    ]
  },
  {
    slug: 'gold-modika', name: 'Gold Modika Leadership Institute & Consulting', industry: 'Leadership coaching & consulting', year: '2026', url: 'https://goldmodika.com',
    summary: 'The business had a PowerPoint company profile and no website. I turned the deck into a five-page site.',
    did: [
      'Site map and copy written from the PowerPoint profile.',
      'Brand tokens: navy and gold.',
      'Curated 98 photos with a Python image pipeline.',
      'Full-bleed heroes with gradient overlays, a contact bar and a stats band with an original SVG graphic. Fixed slow image loading on the live site.'
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'Framer Motion', 'Python / Pillow', 'Netlify'],
    images: [
      cl('gmlc-home-hero', 1470, 771, 'Gold Modika home page', 'Full-bleed portrait with a navy gradient overlay.'),
      cl('gmlc-services-delivery-grid', 1470, 771, 'How the programmes are delivered', 'How the programmes are delivered.', 'half'),
      cl('gmlc-stats-band', 1470, 771, 'Stats band', 'Credibility band with a custom SVG graphic.', 'half')
    ]
  },
  {
    slug: 'b-excel-radiology', name: 'B Excel Radiology', industry: 'Diagnostic imaging · Tzaneen', year: '2026', url: 'https://bexcelradiology.co.za',
    summary: 'A brand system, website and print for a multi-service radiology practice with outreach clinics.',
    did: [
      'Corporate identity and content guide in purple and gold.',
      'An 8-page site with a custom S-curve hero image and 49 patient questions in 7 groups.',
      'A double-sided flyer for mammogram and ultrasound services that matches the web CI.'
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    images: [
      cl('bexcel-home-hero-no-nav', 1470, 681, 'B Excel Radiology home page hero', 'Custom clipped hero image.', 'half'),
      cl('bexcel-faq-page', 1470, 771, 'Patient FAQ page', '49 patient questions in 7 groups.', 'half')
    ]
  }
];

// Earlier client websites, all still live with a Briggi Tech footer credit.
export const earlierClients: Client[] = [
  { slug: 'dr-mulaudzi', name: 'Dr Ntshengedzeni Mulaudzi', industry: 'Gynaecologist & obstetrician · 5 Limpopo practices', year: '2018', url: 'https://ntshengemulaudzi.co.za', summary: 'Practice site for a specialist with five locations. Designed, hosted and still maintained.', did: [], stack: ['WordPress'], images: [cl('mulaudzi-home-hero', 1470, 771, 'Dr Mulaudzi website', 'Practice site for a specialist with five Limpopo locations.')] },
  { slug: 'eko-kobra', name: 'Eko Kobra', industry: 'Security & training · Eastern Cape', year: '2018', url: 'https://ekokobra.co.za', summary: 'Early work: training, guarding, armed response and a shooting range, in one place.', did: [], stack: ['WordPress'], images: [cl('ekokobra-home-hero', 1470, 771, 'Eko Kobra website', 'Early work for an Eastern Cape security company.')] },
  { slug: 'dr-poto', name: 'Dr MA Poto', industry: 'Psychiatrist · Polokwane', year: '2020', url: 'https://drpoto.co.za', summary: 'Practice site with the conditions treated explained for patients.', did: [], stack: ['WordPress'], images: [cl('drpoto-home-hero', 1470, 771, 'Dr Poto website', 'Practice site for a Polokwane psychiatrist.')] },
  { slug: 'linkage-sa', name: 'Linkage SA Group', industry: 'ICT & 4IR advisory · Limpopo', year: '2021', url: 'https://linkagegroup.co.za', summary: 'Corporate site for an ICT empowerment group, with its events and community work.', did: [], stack: ['WordPress'], images: [cl('linkage-home-hero', 1470, 771, 'Linkage SA Group website', 'Corporate site for an ICT empowerment group.')] },
  { slug: 'bahlaloga', name: 'Bahlaloga Holdings', industry: 'Cleaning services · Gauteng', year: '2021', url: 'https://bahlalogaholdings.co.za', summary: 'Site for a residential and commercial cleaning company.', did: [], stack: ['WordPress'], images: [cl('bahlaloga-home-hero', 1470, 771, 'Bahlaloga Holdings website', 'Site for a Gauteng cleaning company.')] },
  { slug: 'dinaledi', name: 'Dinaledi Composite Engineering', industry: 'Composite engineering · Pretoria', year: '2022', url: 'https://dinaledi-composite.com', summary: 'First online presence for a carbon-fibre and composite parts maker for mine ventilation fans.', result: 'The client reports multiple enquiries through the site.', did: [], stack: ['WordPress'], images: [cl('dinaledi-home-hero', 1470, 771, 'Dinaledi Composite Engineering website', 'B2B site for a composite engineering manufacturer.')] },
  { slug: 'tir7', name: 'TiR7 Aluminium & Glares', industry: 'Aluminium & glass · Centurion & Limpopo', year: '2023', url: 'https://tir7.co.za', summary: 'Product-led site for an aluminium, glass and stainless steel fabricator.', did: [], stack: ['WordPress', 'Elementor'], images: [cl('tir7-home-hero', 1470, 771, 'TiR7 website', 'Product-led site for an aluminium and glass fabricator.')] }
];

/** A project whose page is live. */
export const isPublished = (p: Project) => Boolean(p.caseStudy && !p.draft);

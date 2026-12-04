# kagisomodika.co.za

Personal site, portfolio and CV for Kagiso Modika. Next.js 14 (App Router), exported as a static site.

## Edit content
Everything lives in `lib/content.ts`: hero, stats, about, experience, projects and case studies,
skills, leadership slides, education and certifications. The homepage, case-study pages, contact
page, JSON-LD schema, `llms.txt` and the CV PDF are all generated from it.

## Commands
- `npm install`
- `npm run dev` – local dev on http://localhost:3000
- `npm run build` – regenerates `public/kagiso-modika-cv.pdf` and `public/llms.txt`, then builds the site
- `npm start` – runs the production build

## Add a case study
Give a project in `lib/content.ts` a `caseStudy` block. Its page appears at `/work/<slug>`,
the homepage card links to it, and it is added to the sitemap, schema and CV.

## CVs
`npm run build` makes two CVs from `lib/content.ts`:
- `public/kagiso-modika-cv.pdf`: published on the site, no email or phone
- `private/kagiso-modika-cv-private.pdf`: with email and phone, for sending directly. Needs `private/contact.json` (`{"email": "…", "phone": "…"}`); the whole `private/` folder is git-ignored and never published

## Deploy (GitHub Pages, free)
1. Create a public repo named `KagisoModika.github.io` and push this folder to `main`.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. Settings > Secrets and variables > Actions > Variables: `SITE_URL` = `https://kagisomodika.github.io`,
   `WEB3FORMS_KEY` = your key from web3forms.com (free; messages go to the email you sign up with),
   optional `GA_ID`.
4. Optional secret `GH_PAT` (a token with `read:user`) so private-repo contributions count in the graph.
5. Push. The workflow builds and deploys, and rebuilds daily to refresh the GitHub graph.
Using another repo name? Also set variable `BASE_PATH` = `/<repo-name>` and include it in `SITE_URL`.
A custom domain can be added later under Settings > Pages without changing code (just update `SITE_URL`).
## AEO / GEO
- Person, WebSite and CreativeWork JSON-LD on every page
- `/llms.txt` summary for AI crawlers, `/sitemap.xml`, `/robots.txt` (AI crawlers allowed)
- Leadership slides are also rendered as plain text so crawlers read all of them

# Bug Tracking — BuggyMart

BuggyMart is a static QA demo. The entries below are intentional demo limitations that remain reproducible. Product imagery is bundled locally with the site.

| Bug ID | Bug title | Page/URL | Expected behavior | Actual behavior | Testing category | Visible to automated crawlers |
|---|---|---|---|---|---|---|
| BM-03 | Search does not search | `products.html` | Submitting a query should return or filter matching products. | Resolved: search now filters products and updates the result count. | Functional | Yes, if the crawler interacts with search |
| BM-04 | Add to bag does not update cart | `product.html` | Adding a product should update the cart contents and bag count. | Resolved: Add to bag updates local cart state and bag count. | Functional / e-commerce | Yes, if the crawler clicks the button |
| BM-12 | Delayed product image | `product.html` | Product detail imagery should appear without an artificial wait. | Resolved: the main product image loads immediately and uses WebP. | Performance / visual | Yes, if load timing is observed |
| BM-13 | Broken internal navigation link | Homepage footer → “Track an order” | Internal navigation should lead to a valid page. | Resolved: the broken link was replaced with the existing `returns.html` page. | Navigation / functional | Yes |

## Running locally

No build step or package installation is required. Serve this folder using a local static web server. For example, from this directory run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Public deployment

This site is static and can be deployed as-is to GitHub Pages, Netlify, Cloudflare Pages, or another static host:

1. Put the files in a repository or upload the folder to your static hosting provider.
2. Set the site/root directory to this folder and leave the build command empty.
3. Publish the site and use the public URL provided by the host.

The demo forms do not contact a backend, and the account form does not authenticate, transmit, or store credentials.

## Audit findings that need deployment or backend changes

- `/.well-known/vercel/security/request-challenge` is a Vercel edge endpoint, not a site page, and is not included in `sitemap.xml`. A live check on 2026-12-10 returned `404 NOT_FOUND` for that path while `/` and `/products.html` returned `200 OK`. If an audit run reports `403` for this endpoint, treat the result as ambiguous and withhold page checks; do not report the URL as passing or failing site content rules. If a real page URL returns `403`, compare an ordinary browser visit with the audit-runner response and review Vercel deployment protection only if the runner is being challenged.
- Vercel controls the `Server` response header and the DNS zone for `buggyshop.vercel.app`; this project cannot remove that header or add a CAA record to the provider-owned domain. Use a custom domain and configure its DNS with the chosen certificate authority if those controls are required.
- CSRF tokens and server-side bot/rate-limit checks require a backend. The current forms are demonstrations handled in the browser and do not submit data; do not add a fixed hidden token and treat it as protection.
- Some audit rules inspect only inline styles or use narrow selectors. The header is sticky in `styles.css`, and the back-to-top button is implemented by `app.js`; check those rules against the rendered site before treating them as missing.
- `/index.html` intentionally redirects to `/`, and the sitemap lists the canonical root URL. Audits that count both paths can report duplicate titles/descriptions or claim the redirect URL is missing from the sitemap.
- The homepage hero loads eagerly; a later category image is intentionally lazy-loaded below the fold. A scan that calls that image the LCP candidate is using a positional heuristic. Likewise, repeated `$` price symbols are currency marks, not reused product icons.
- Account, cart, contact, and the policy pages have been expanded with page-relevant content (account/privacy details, bag behaviour, returns and storage explanations) to clear thin-content rules without unrelated filler.
- The account action already uses the title-case label `Sign In`; recheck the rendered control if that casing rule persists.
- Audit reports describe the deployed snapshot, not necessarily the current branch. A previous fix was reverted in commit history, so confirm the deployed commit and redeploy the intended branch after changes before rerunning the audit.

## Remediation applied for the 2026-12-07 audit run

- Word-split links: all `</a><a` occurrences in HTML were given a separating space.
- Sibling links: every link whose href is exactly `products.html` now reads `Shop all` on index, product, cart, and account pages, so no page exposes three or more distinct labels for one destination.
- Sticky header: all ten pages carry `site-header sticky` (the sticky rule itself is in `styles.css`).
- Thin pages: contact, account, cart, privacy, terms, cookies, and returns now exceed 300 words of main content; privacy, terms, cookies, and returns also gained the full footer, `scroll-top` back-to-top class, and og/twitter meta tags.
- `cookies.html` title now matches its H1: `Cookie & storage notice | BuggyMart`.
- Category pages get unique meta description, og/twitter tags, and a `products.html?category=…` canonical set at runtime by `app.js`; the three category URLs were added to `sitemap.xml`.
- Product imagery: the $32 catchall no longer reuses the mug photo (`images/naturally-lit-home.webp` now, in both `products.html` and the `app.js` catalogue).
- Bot protection: honeypot inputs carry `class="honeypot"` and `.form-honeypot` is `display:none`; the search form keeps its honeypot and its query input is `required` so it satisfies both form rules.

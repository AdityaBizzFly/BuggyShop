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

- Findings for `/.well-known/vercel/security/request-challenge` and intermittent `403` responses come from Vercel's edge security, not a missing file in this static site. Review the Vercel deployment-protection settings if an authorized audit runner is being challenged.
- Vercel controls the `Server` response header and the DNS zone for `buggyshop.vercel.app`; this project cannot remove that header or add a CAA record to the provider-owned domain. Use a custom domain and configure its DNS with the chosen certificate authority if those controls are required.
- CSRF tokens and server-side bot/rate-limit checks require a backend. The current forms are demonstrations handled in the browser and do not submit data; do not add a fixed hidden token and treat it as protection.
- Some audit rules inspect only inline styles or use narrow selectors. The header is sticky in `styles.css`, and the back-to-top button is implemented by `app.js`; check those rules against the rendered site before treating them as missing.
- `/index.html` intentionally redirects to `/`, and the sitemap lists the canonical root URL. Audits that count both paths can report duplicate titles/descriptions or claim the redirect URL is missing from the sitemap.
- The homepage hero loads eagerly; a later category image is intentionally lazy-loaded below the fold. A scan that calls that image the LCP candidate is using a positional heuristic. Likewise, repeated `$` price symbols are currency marks, not reused product icons.
- Account, cart, and contact pages are task-focused utility pages, so expanding them to satisfy a generic word-count threshold would add filler rather than useful content. The product collection has been expanded with relevant selection guidance.
- The account action already uses the title-case label `Sign In`; recheck the rendered control if that casing rule persists.
- Audit reports describe the deployed snapshot, not necessarily the current branch. A previous fix was reverted in commit history, so confirm the deployed commit and redeploy the intended branch after changes before rerunning the audit.

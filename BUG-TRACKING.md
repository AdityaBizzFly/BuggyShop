# Bug Tracking — BuggyMart

BuggyMart is a static QA demo. The entries below are intentional demo limitations that remain reproducible. Product imagery is bundled locally with the site.

| Bug ID | Bug title | Page/URL | Expected behavior | Actual behavior | Testing category | Visible to automated crawlers |
|---|---|---|---|---|---|---|
| BM-03 | Search does not search | `products.html` | Submitting a query should return or filter matching products. | Submission is prevented and the displayed products remain unchanged. | Functional | Yes, if the crawler interacts with search |
| BM-04 | Add to bag does not update cart | `product.html` | Adding a product should update the cart contents and bag count. | The button has no cart action; the bag and cart contents do not change. | Functional / e-commerce | Yes, if the crawler clicks the button |
| BM-12 | Delayed product image | `product.html` | Product detail imagery should appear without an artificial wait. | The main product image source is removed on load and restored after 1.8 seconds. | Performance / visual | Yes, if load timing is observed |
| BM-13 | Broken internal navigation link | Homepage footer → “Track an order” | Internal navigation should lead to a valid page. | The link targets `order-status.html`, which is not included. | Navigation / functional | Yes |

## Running locally

No build step or package installation is required. Serve this folder using a local static web server. For example, from this directory run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Public deployment

This site is static and can be deployed as-is to GitHub Pages, Netlify, Cloudflare Pages, or another static host:

1. Put the files in a repository or upload the folder to your static hosting provider.
2. Set the site/root directory to this folder and leave the build command empty.
3. Publish the site and use the public URL provided by the host.

The demo forms do not contact a backend, and the account form does not authenticate, transmit, or store credentials.

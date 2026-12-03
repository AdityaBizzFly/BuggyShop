# Bug Tracking — BuggyMart

BuggyMart is a static QA demo. Findings marked Fixed have been resolved; the remaining entries are intentional and should remain reproducible. Product imagery and fonts use remote Unsplash and Google Fonts URLs; internet access may be needed for those assets.

| Bug ID | Bug title | Page/URL | Expected behavior | Actual behavior | Testing category | Visible to automated crawlers | Status |
|---|---|---|---|---|---|---|---|
| BM-01 | Broken product image | `products.html` | Every product image should load successfully. | The “Little Things Catchall” image URL is intentionally invalid and displays a broken image. | Image / visual | Yes | Fixed |
| BM-02 | Login accepts empty credentials | `account.html` | Sign-in should require valid email and password before accepting submission. | Submitting the empty sign-in form displays a welcome message. No credentials are sent or stored. | Form validation / functional | Yes, if the crawler submits the form | Open |
| BM-03 | Search does not search | `products.html` | Submitting a query should return or filter matching products. | Submission is prevented and the displayed products remain unchanged. | Functional | Yes, if the crawler interacts with search | Open |
| BM-04 | Add to bag does not update cart | `product.html` | Adding a product should update the cart contents and bag count. | The button has no cart action; the bag remains at zero and the cart page remains unchanged. | Functional / e-commerce | Yes, if the crawler clicks the button | Open |
| BM-05 | Homepage missing meta description | `index.html` | The homepage should include a useful `<meta name="description">`. | No meta description is present in the homepage head. | SEO / metadata | Yes | Fixed |
| BM-06 | Incorrect page title | `contact.html` | The page title should identify the Contact page. | The title incorrectly reads “BuggyMart \| Home”. | SEO / metadata | Yes | Fixed |
| BM-07 | Multiple homepage H1 elements | `index.html` | A page should have one primary H1 heading. | The homepage contains two H1 elements. | Accessibility / semantics | Yes | Fixed |
| BM-08 | Product image missing alt text | `index.html` | Informative images should have meaningful alternative text. | The second “Shop by mood” category image has no `alt` attribute. | Accessibility | Yes | Fixed |
| BM-09 | Low-contrast announcement text | All pages (shared header) | Text and background should meet WCAG contrast guidance. | Small, muted announcement text on a dark green background has intentionally poor contrast. | Accessibility / visual | Yes, with contrast analysis | Open |
| BM-10 | Account inputs have no labels | `account.html` | Email and password fields should have programmatically associated labels. | Both account fields rely on placeholders and have no labels. | Accessibility / forms | Yes | Fixed |
| BM-11 | Horizontal overflow on mobile | `index.html` at narrow viewport | The page should fit the viewport without horizontal scrolling. | The hero image container is intentionally wider than the mobile content area, causing horizontal overflow. | Responsive / visual | Yes, at a mobile viewport | Open |
| BM-12 | Delayed product image | `product.html` | Product detail imagery should appear without an artificial wait. | The main product image source is removed on load and restored after 1.8 seconds. | Performance / visual | Yes, if load timing is observed | Open |
| BM-13 | Broken internal navigation link | Homepage footer → “Track an order” | Internal navigation should lead to a valid page. | The link targets `order-status.html`, which is not included. | Navigation / functional | Yes | Fixed |
| BM-14 | Contact accepts invalid email | `contact.html` | The email field should validate the address format before submission. | The field is `type="text"` and the form accepts any value, including malformed addresses. | Form validation | Yes, if the crawler submits invalid data | Fixed |
| BM-15 | Missing favicon | All pages | The site should provide a favicon and declare it in the document head. | No favicon file or `<link rel="icon">` declaration is present. | Metadata / browser compatibility | Yes | Fixed |

## Running locally

No build step or package installation is required. Serve this folder using a local static web server. For example, from this directory run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Public deployment

This site is static and can be deployed as-is to GitHub Pages, Netlify, Cloudflare Pages, or another static host:

1. Put the files in a repository or upload the folder to your static hosting provider.
2. Set the site/root directory to this folder and leave the build command empty.
3. Publish the site and use the public URL provided by the host.

The demo forms do not contact a backend, and the account form does not authenticate, transmit, or store credentials.

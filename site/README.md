# The UV Observer — website

Built from the Claude Design handoff in `../project/UV Observer Website.dc.html`.
[Astro](https://astro.build) static site; interactive pieces (ticker, menus, carousels, Police Blotter / Forum,
archive search) are small React islands. Every other part of the page is plain HTML.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then writes the static site to dist/
```

## Deploying
Any static host works (Netlify, Vercel, Cloudflare Pages). Connect the GitHub repo and use:
- **Base directory:** `site`
- **Build command:** `npm run build`
- **Publish directory:** `site/dist` (or `dist` relative to the base)
- **Node:** 22 (`.nvmrc`)

`site` in `astro.config.mjs` is set to `https://www.uvobserver.com` for canonical URLs, social previews and the sitemap.

## URLs
| Page | Path |
| --- | --- |
| Home | `/` |
| Story | `/story/<headline-slug>/` |
| Archive | `/archive/` and `/archive/<section>/` (e.g. `/archive/food-and-dining/`) |
| Shop / Contact | `/shop/`, `/about/` |

Story slugs are made from the headline and assigned oldest-first, so a repeated headline gets `-2`, `-3`
and publishing a new story never changes an existing URL. Links from the first preview (`/#/story/274`) are
forwarded to the new paths. Every page has a title, description, canonical URL and Open Graph image;
`sitemap-index.xml` is generated on build.

## Content
- `src/data/content.ts` is generated verbatim from the prototype: `npm run extract-data`.
- `src/data/index.ts` holds the homepage selection rules (no duplicate headlines, the Microfiche draws only
  stories not on the homepage, Recycled Content picks a seasonal story; it updates when the site rebuilds).
- Images live in `public/assets/`.

## Shop (Shopify)
- Products load from Shopify's Storefront API at build time (`src/data/shop.ts`); the cart runs in the
  browser against the same API (`src/lib/cart.ts`) and hands off to Shopify checkout. Store domain and the
  public Storefront token are in `src/lib/shopify.ts`.
- Products must be published to the **Headless** sales channel. Each product gets a page at
  `/shop/<handle>/` with every Shopify image, the formatted description, its SEO title/description and
  schema.org Product data.
- Ordering, set with manual collections in Shopify (matched by URL handle, published to Headless):
  `shop` orders the Shop page (products not in it follow, newest first); `featured` picks the Support UV
  Observer items (otherwise the first two on the Shop page).
- If Shopify can't be reached at build time, the site falls back to the prototype's product list with links
  to the old store. The build log says which it used (`[shop] Loaded N products from Shopify.`).
- Product changes appear on the next build. To rebuild on every change, add a Cloudflare Pages deploy hook and
  point a Shopify product-update webhook at it.

## Homepage = current issue, archive = pay if you want
- The homepage leads with the newest print edition in `src/data/print.ts` that has a `stories` list
  (`CURRENT_ISSUE`): its first story is the lead, the next three follow, the rest are listed under
  "More in This Issue". New issue: add it to the top of `PRINT_EDITIONS` with its headlines in `stories`.
- The sidebar shows stories posted since that issue and seasonal picks from past years (they change daily).
- Free to read: the current issue, everything since it, and the seasonal picks (`FREE_STORY_IDS`).
  Any other story uses a meter of 3 free stories per 30 days, then shows the gate. The archive list shows
  12 stories, then blurs the rest behind the gate.
- Honor system, stored in the reader's browser (`src/lib/access.ts`). Story HTML stays complete, so search
  engines and shared links are unaffected.
- Settings and every word on the gate: `src/data/paywall.ts`. Paste the Stripe Payment Link
  ("customers choose what to pay") into `STRIPE_PAY_WHAT_YOU_WANT_URL`, and set its after-payment redirect
  to `https://www.uvobserver.com/?archive=paid`, which unlocks the archive in that browser.

## Not wired yet
- **Newsletter:** the email form posts to Substack's embed endpoint in a new tab (`SUBSTACK_SUBSCRIBE_ACTION`);
  verify against the live publication.
- **Instagram:** the three posts are static; there is no live feed.

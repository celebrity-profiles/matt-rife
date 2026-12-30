# Matt Rife — Stay Golden

A full multi-page Next.js experience for the Stay Golden tour era, preserving the original editorial art direction: warm paper, bold black typography, restrained lime accents, oversized Space Grotesk headlines and credited local photography.

## Application

- **Next.js App Router + React** — TypeScript, reusable page sections, shared navigation and footer, route-level metadata and an exported sitemap.
- **Dedicated pages** — Home, Shows, Watch, Media, About, Shop, Club Rife, Membership, Passes, FAQ, Journal, individual journal stories and a protected management dashboard.
- **Working interactions** — event search and upcoming/all filters; merchandise search, category filters and price sorting; photo lightbox; YouTube video viewer; journal search/category filters; responsive dropdown navigation and accordion FAQs.
- **Local-first media** — tour, gallery, video thumbnails and product images are downloaded into `public/media/` and included in the static export.
- **Connected official providers** — ticket links continue to the listed event ticketing partner; product cards continue to Shopify. This website does not claim to process payments or control ticket/stock inventory.
- **Membership and VIP previews** — non-transactional presentation only until benefits, terms, billing and a secure payment integration are approved.
- **Management** — `/admin/` contains publishing links and workflow notes. Keep the existing Cloudflare Access policy on `/admin*`; the page itself is not an authentication layer.

## Local development

Requirements: Node.js 22 (minimum supported by the selected Next.js release is Node 20.9).

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Validate and build:

```bash
npm run typecheck
npm run build
```

The Next.js static export is written to `out/`. GitHub Actions copies that export into `dist/`, the directory served by the existing Cloudflare Worker.

## Routes

| Route | Purpose |
|---|---|
| `/` | Editorial home and navigation into each section |
| `/shows/` | Searchable tour dates and official ticket links |
| `/watch/` | Featured YouTube video and selected clips |
| `/media/` | Credited photo wall and video gallery |
| `/about/` | Profile overview and official public channels |
| `/shop/` | Searchable, filterable official product catalogue |
| `/club-rife/` | Club Rife collection |
| `/membership/` | Membership concept preview (not accepting payments) |
| `/passes/` | General ticket, VIP and travel-experience information |
| `/faq/` | Site, ticket, store and membership FAQs |
| `/journal/` | Searchable story archive |
| `/journal/[slug]/` | Individual, source-attributed story pages |
| `/admin/` | Management control room (Cloudflare Access protected) |

## Content and automation

Content is maintained in `content/events.json`, `content/articles.json`, `content/media.json` and `content/products.json`. The existing scripts remain in use:

- `scripts/sync-content.mjs` refreshes the reviewed event feed and sourced journal entries.
- `scripts/download-media.mjs` fetches and validates the local photo/product/video thumbnail set.

The GitHub Actions workflow runs on source pushes, on a daily schedule and by manual dispatch. It installs the locked dependencies, type-checks, builds Next.js, verifies all exported routes and local media, then refreshes the tracked `dist/` directory.

## Hosting and architecture

The application uses Next.js static export (`output: "export"`) with `trailingSlash: true`. This gives each route a pre-rendered HTML page while keeping client-side React interactions. Local assets stay same-origin. The existing Worker hostname and origin remain the delivery edge; it maps clean route requests such as `/shows/` to `dist/shows/index.html`.

Static export does not provide request-time server functions, user sessions, database writes or payment webhooks. Do not add payment credentials to the client bundle. Any future paid membership or first-party commerce work must use a secured server-side service and an approved payment provider. Shopify remains the order/inventory system and each event's ticketing partner remains the source of truth for ticket availability and terms.

## Public destinations

- Official tour/site: https://mattrifeofficial.com/
- Official store: https://shop.mattrifeofficial.com/
- Club Rife collection: https://shop.mattrifeofficial.com/collections/club-rife
- Ticketmaster artist listing: https://www.ticketmaster.com/artist/2431961
- Suite Rife on Deck: https://www.suiterifeondeck.com/

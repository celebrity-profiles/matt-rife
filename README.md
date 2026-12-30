# Matt Rife — Stay Golden

A multi-page Next.js App Router website styled with **Tailwind CSS v4.3.5**. The visual direction keeps the original warm-paper, black and acid-lime palette while giving each section its own editorial layout.

## Stack

- Next.js 16.5.3, React 19 and TypeScript.
- Tailwind CSS 4.3.5 using the official `@tailwindcss/postcss` integration.
- App Router with a static export for the existing Cloudflare Worker host.
- Local photography, video thumbnails and product artwork in `public/media/`.

## Pages

Home, Shows, Watch, Media, About, Shop, Club Rife, Membership, Passes, FAQ, Journal, individual Journal stories and a Cloudflare Access-protected management dashboard.

## Interactive features

- Tour-date search and upcoming/all date filters.
- Merchandise search, collection filters and price sorting.
- Responsive navigation and accessible section links.
- Photo viewer, video player, journal search and category filters.
- Individual story pages with attribution and original-source links.

## Local development

Requires Node.js 22.

```bash
npm install
npm run dev
```

Type-check and production build:

```bash
npm run typecheck
npm run build
```

Next.js writes a static export to `out/`. The GitHub Actions workflow combines the compiled Tailwind bundles into `out/site-design.css`, assembles the Worker assets in `dist/`, validates every route and design utility, then publishes the generated website.

## Content

The source data is in `content/events.json`, `content/articles.json`, `content/media.json` and `content/products.json`. Media download and content refresh scripts remain in `scripts/`.

## Production architecture

The public site is delivered through the existing Cloudflare Worker at:

https://matt-rife-site.matt-rife.workers.dev/

The Worker serves a dedicated same-origin `/site-design.css` response in addition to the Next.js chunk files. This is explicitly checked in the deployment workflow so an HTML page cannot be published without its stylesheet.

Static export does not provide server-side sessions, persistent database writes, payment webhooks or request-time APIs. Ticket checkout remains on the event's official ticketing destination; product orders, inventory and fulfilment remain on Shopify. Paid membership tiers are previews only. Do not add payment secrets to the client application.

The `/admin/` route must remain behind the existing Cloudflare Access policy. The admin screen is a publishing dashboard, not an authentication layer.

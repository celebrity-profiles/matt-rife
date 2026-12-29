# Matt Rife — Stay Golden

A polished, responsive artist-site experience for Matt Rife, built as a static-first site for Cloudflare Pages. The design direction is editorial rather than template-driven: warm paper, black type, restrained lime accents, a press-photo hero, clear show conversion paths and a product-led official-store grid.

## Experience

- **Home / profile:** a portrait-led landing page, short biography, official video channel and social links.
- **Media room:** editorial photo wall with source links, accessible photo viewer, click-to-play privacy-enhanced YouTube embeds and a curated media catalogue in `content/media.json`.
- **Live interactions:** searchable show listings, Google Calendar save links, next-show countdown, product search/filters, mobile navigation and share/back-to-top controls.
- **Shows:** date-led tour listings with links to the specific event page. Ticket prices, availability, seating, fees and event policies remain with the official ticketing partner.
- **Shop:** searchable product grid with category filters, product photography and direct product links. The Bag link opens the existing Shopify cart; Shopify remains the system of record for variants, inventory, shipping, tax and payment.
- **Club Rife:** dedicated collection page for the two current Club Rife products.
- **Passes:** general admission and event-specific VIP/tour experiences. VIP is not assumed to exist for every date; packages link to the event that actually lists them.
- **Membership concepts:** Free / Golden Insider / Premium Access presentation. Paid enrolment is intentionally disabled until management signs off on benefits, pricing, renewals, cancellation/refund terms and a connected payment processor.
- **Journal:** generated archive and individual crawlable story pages. Third-party coverage is attributed and links to the original publisher; auto-generated tour notes link to the relevant ticket listing.
- **Admin:** `/admin/` is included in source, with links to content files, GitHub Actions, Shopify and Ticketmaster. Do not publish it until Cloudflare Access has an allow-policy for management email addresses.

## Local development

Requirements: Python 3.11+ and Node.js 22+.

```bash
python3 scripts/build-static.py
python3 -m http.server 8000 --directory dist
```

The public build is written to `dist/`. Admin is excluded by default. To include it in a build after Cloudflare Access is configured:

```bash
PUBLISH_ADMIN=true SITE_URL=https://your-production-hostname python3 scripts/build-static.py
```

Set `SITE_URL` to the final canonical HTTPS host so generated canonical paths and `sitemap.xml` match production.

## Cloudflare Pages

Connect `celebrity-profiles/matt-rife` to a **new Git-connected** Cloudflare Pages project. Use:

- Production branch: `main`
- Root directory: `/`
- Build command: `python3 scripts/build-static.py`
- Build output directory: `dist`
- Environment: `SITE_URL=https://your-production-hostname`
- Keep `PUBLISH_ADMIN=false` until the Access application and policy have been tested.

Do not try to convert the previous `matt-rife-preview` Direct Upload project into a Git-connected project; create a separate Git-connected production project. Once connected, pushes to `main` should trigger builds.

## Admin security

Protect `/admin*` with a Cloudflare Access self-hosted application and an allow policy for the management email list. The admin dashboard is not an authentication system; the Cloudflare Access layer must be active before setting `PUBLISH_ADMIN=true`. Test the access policy in a private browser session and confirm an unapproved email is denied.

## Content automation

`.github/workflows/content-refresh.yml` runs daily at 04:17 UTC and supports manual runs. It invokes `scripts/sync-content.mjs`, which:

1. removes expired event dates from the reviewed JSON seed;
2. checks the public official tour page without replacing the verified ticket URLs;
3. fetches a Google News RSS search for relevant Matt Rife coverage;
4. adds short, attributed tour-note and news entries to `content/articles.json`;
5. commits content changes to `main`, causing the Git-connected Pages project to rebuild.

The event updater deliberately does not fabricate event records or replace ticket URLs with a generic artist listing. New events and their direct links should be added to `content/events.json and `content/media.json`` once verified.

Enable GitHub Actions and ensure the repository setting **Actions → General → Workflow permissions** allows the `GITHUB_TOKEN` to read and write repository contents.

## Commerce, subscriptions and ticketing

- Merchandise is sold through the existing official Shopify storefront. Product cards open real Shopify product pages and the Bag link opens the Shopify cart. This avoids creating a second order, payment, inventory or customer database.
- Ticket checkout, seat inventory and VIP packages are supplied by the event's linked ticketing provider. Availability and inclusions differ by event.
- Membership plans are presented but not payable yet. Connect the approved billing provider (e.g. Stripe or Shopify Subscriptions), define cancellation/refund rules and entitlement handling, and add real server-side subscription webhooks before turning on paid plans.
- Never expose payment API secrets in the static site. Put secrets in Cloudflare Worker secrets / environment variables and process payment events server-side.

## Source destinations

- Official site / tour: https://www.officialmattrife.com/
- Official store: https://shop.mattrifeofficial.com/
- Official Club Rife collection: https://shop.mattrifeofficial.com/collections/club-rife
- Ticketmaster artist listing: https://www.ticketmaster.com/artist/2431961
- Suite Rife on Deck: https://www.suiterifeondeck.com/

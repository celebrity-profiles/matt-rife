#!/usr/bin/env python3
"""Build the static Cloudflare Pages output and generated journal articles.

The public site is built by default. Set PUBLISH_ADMIN=true only after a
Cloudflare Access application and allow policy are active for /admin*.
"""
from pathlib import Path
import html
import json
import os
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SITE_URL = os.getenv("SITE_URL", "https://matt-rife-preview.pages.dev").rstrip("/")
PUBLISH_ADMIN = os.getenv("PUBLISH_ADMIN", "false").lower() == "true"

if DIST.exists():
    shutil.rmtree(DIST)
DIST.mkdir(parents=True)

# Copy the committed, local media library into the published site.
PUBLIC = ROOT / "public"
if PUBLIC.exists():
    shutil.copytree(PUBLIC, DIST, dirs_exist_ok=True)

read_json = lambda name: json.loads((ROOT / "content" / name).read_text(encoding="utf-8"))
events = read_json("events.json")
products = read_json("products.json")
articles = read_json("articles.json")
media = read_json("media.json")
def esc(value):
    return html.escape(str(value or ""), quote=True)

def render_product_card(product):
    name = esc(product.get("name", "Official merchandise"))
    image = esc(product.get("image", ""))
    art = esc(product.get("art", "MATT RIFE"))
    visual = (f'<img src="{image}" alt="{name}" loading="lazy" decoding="async" data-art="{art}">'
              if image else f'<div class="product-art">{art}</div>')
    return f'''<article class="product-card">
      <a href="{esc(product.get('url', 'https://shop.mattrifeofficial.com/'))}" target="_blank" rel="noopener noreferrer" aria-label="View {name} in the official store">
        <div class="product-image">{visual}<span class="product-label">{esc(product.get('tag', 'Official'))}</span></div>
      </a>
      <div class="product-info"><h3>{name}</h3><strong>{esc(product.get('price', 'View item'))}</strong></div>
      <div class="product-bottom"><span class="product-availability">{esc(product.get('availability', 'Official store'))}</span>
      <a class="product-link" href="{esc(product.get('url', 'https://shop.mattrifeofficial.com/'))}" target="_blank" rel="noopener noreferrer">Choose options ↗</a></div>
    </article>'''

def render_gallery_photo(photo, index):
    title = esc(photo.get("title", "Matt Rife photo"))
    image = esc(photo.get("image", ""))
    alt = esc(photo.get("alt", title))
    source = esc(photo.get("source", "SOURCE"))
    source_url = esc(photo.get("sourceUrl", "https://mattrifeofficial.com/"))
    shape = esc(photo.get("shape", "portrait"))
    fallback = esc(photo.get("fallback", ""))
    fallback_attr = f' onerror="this.onerror=null;this.src=\'{fallback}\'"' if fallback else ""
    return f'''<article class="gallery-card gallery-{shape}">
      <a class="gallery-image-button" href="{image}" target="_blank" rel="noopener noreferrer" aria-label="Open {title}">
        <img src="{image}" alt="{alt}" loading="lazy" decoding="async"{fallback_attr}>
        <span class="gallery-expand" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h12v12M20 4 9 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
      <div class="gallery-caption"><strong>{title}</strong><a href="{source_url}" target="_blank" rel="noopener noreferrer">{source} ↗</a></div>
    </article>'''

def render_video_card(video):
    video_id = str(video.get("id", ""))
    if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id):
        return ""
    title = esc(video.get("title", "Matt Rife video"))
    embed = f"https://www.youtube-nocookie.com/embed/{video_id}?rel=0"
    return f'''<article class="media-video-card">
      <div class="media-video-embed"><iframe class="inline-video-frame" src="{embed}" title="{title}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
      <div class="media-video-meta"><span>{esc(video.get("eyebrow", "VIDEO"))}</span><span>{esc(video.get("date", ""))}</span></div>
      <h4>{title}</h4><p>{esc(video.get("description", ""))}</p>
      <a href="{esc(video.get("url", "https://www.youtube.com/@MattRifeComedy"))}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>
    </article>'''



html_source = (ROOT / "index.html").read_text(encoding="utf-8")
css_source = (ROOT / "styles.css").read_text(encoding="utf-8")
js_source = (ROOT / "app.js").read_text(encoding="utf-8")

for name, data in [("EVENTS", events), ("PRODUCTS", products), ("ARTICLES", articles)]:
    pattern = rf"const FALLBACK_{name} = \[.*?\];"
    replacement = f"const FALLBACK_{name} = {json.dumps(data, ensure_ascii=False, separators=(',', ':'))};"
    js_source, count = re.subn(pattern, lambda _: replacement, js_source, count=1, flags=re.S)
    if count != 1:
        raise SystemExit(f"Could not inline content/{name.lower()}.json into app.js")

media_replacement = f"const FALLBACK_MEDIA = {json.dumps(media, ensure_ascii=False, separators=(',', ':'))};"
js_source, media_count = re.subn(r"const FALLBACK_MEDIA = \{.*?\};", lambda _: media_replacement, js_source, count=1, flags=re.S)
if media_count != 1:
    raise SystemExit("Could not inline content/media.json into app.js")

html_source = html_source.replace('<link rel="stylesheet" href="/styles.css">', "<style>\n" + css_source + "\n</style>")
html_source = html_source.replace('<script src="/app.js" defer></script>', "<script>\n" + js_source + "\n</script>")

# Render essential media and merchandise directly into HTML. The site stays visual even
# before JavaScript starts, on slow iOS connections, or when scripts are blocked.
gallery_html = "\n".join(render_gallery_photo(photo, i) for i, photo in enumerate(media.get("photos", [])))
videos_html = "\n".join(render_video_card(video) for video in media.get("videos", []))
products_html = "\n".join(render_product_card(product) for product in products)
html_source = html_source.replace(
    '<div class="gallery-grid" id="galleryGrid"><div class="loading-line">Loading gallery…</div></div>',
    f'<div class="gallery-grid" id="galleryGrid">{gallery_html}</div>'
)
html_source = html_source.replace(
    '<div class="media-video-grid" id="mediaVideoGrid"><div class="loading-line">Loading videos…</div></div>',
    f'<div class="media-video-grid" id="mediaVideoGrid">{videos_html}</div>'
)
html_source = html_source.replace(
    '<div class="product-grid" id="productGrid"><div class="loading-line">Loading the collection…</div></div>',
    f'<div class="product-grid" id="productGrid">{products_html}</div>'
)

html_source = re.sub(r'\s*<link rel="manifest" href="/manifest.webmanifest">', "", html_source)
html_source = html_source.replace(
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%23161714%22/%3E%3Ctext x=%2232%22 y=%2243%22 font-size=%2230%22 font-family=%22Arial%22 font-weight=%22700%22 text-anchor=%22middle%22 fill=%22%23d8f36a%22%3EMR%3C/text%3E%3C/svg%3E">'
)
(DIST / "index.html").write_text(html_source, encoding="utf-8")

# Retain the external stylesheet for generated journal routes and the optional admin route.
(DIST / "styles.css").write_text(css_source, encoding="utf-8")
for name in ["favicon.svg", "manifest.webmanifest", "_headers"]:
    source = ROOT / name
    if source.exists():
        shutil.copy2(source, DIST / name)
robots_source = (ROOT / "robots.txt").read_text(encoding="utf-8")
(DIST / "robots.txt").write_text(robots_source.replace("__SITE_URL__", SITE_URL), encoding="utf-8")

# Static not-found route used by Cloudflare Pages.
not_found_source = ROOT / "404.html"
if not_found_source.exists():
    shutil.copy2(not_found_source, DIST / "404.html")

# Expose the structured content for the client renderer and future integrations.
content_dir = DIST / "content"
content_dir.mkdir()
for filename in ["events.json", "products.json", "articles.json", "media.json"]:
    shutil.copy2(ROOT / "content" / filename, content_dir / filename)

# Generated, crawlable article pages; every page keeps the original publisher link visible.
article_dir = DIST / "journal"
article_dir.mkdir()

def slugify(value):
    value = re.sub(r"[^a-z0-9]+", "-", str(value or "").lower()).strip("-")
    return value[:72] or "story"

def archive_card(article):
    slug = article.get("slug") or slugify(article.get("title"))
    return f'''<article class="journal-archive-card">
      <div class="journal-meta"><span>{esc(article.get('category', 'LATEST'))}</span><span>{esc(article.get('date', ''))}</span></div>
      <h2>{esc(article.get('title', 'Update'))}</h2>
      <p>{esc(article.get('excerpt', ''))}</p>
      <a href="/journal/{esc(slug)}/">Read the update ↗</a>
    </article>'''

archive_cards = "\n".join(archive_card(a) for a in sorted(articles, key=lambda x: x.get("date", ""), reverse=True))
archive_html = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow"><meta name="description" content="Tour notes, comedy updates and selected coverage from the road."><title>The Rife Report — Journal</title><link rel="stylesheet" href="/styles.css"></head><body class="journal-page">
<header class="site-header"><a class="wordmark" href="/" aria-label="Matt Rife home">MATT<span>RIFE</span><i>®</i></a><nav class="main-nav"><a href="/#shows">Shows</a><a href="/#watch">Watch</a><a href="/#shop">Shop</a><a href="/#membership">Memberships</a></nav><a class="header-cta" href="/#shows">Get tickets ↗</a></header>
<section class="journal-page-hero"><p class="eyebrow">FROM THE ROAD · THE LATEST</p><h1>THE <em>RIFE</em><br>REPORT.</h1></section>
<main class="journal-archive"><div class="journal-archive-grid">{archive_cards}</div><a class="journal-back" href="/">← Back to the homepage</a></main>
<footer class="site-footer"><div class="footer-bottom"><span>© {__import__('datetime').datetime.now().year} MATT RIFE</span><span>STORIES LINK TO THEIR ORIGINAL SOURCES.</span><a href="/">Home ↗</a></div></footer></body></html>'''
(article_dir / "index.html").write_text(archive_html, encoding="utf-8")

for article in articles:
    slug = article.get("slug") or slugify(article.get("title"))
    dest = article_dir / slug
    dest.mkdir(exist_ok=True)
    title = article.get("title", "The Rife Report")
    excerpt = article.get("excerpt", "")
    source = article.get("source", "Original source")
    source_url = article.get("url", "https://www.officialmattrife.com/")
    page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow"><meta name="description" content="{esc(excerpt[:155])}"><meta property="og:title" content="{esc(title)} — The Rife Report"><meta property="og:description" content="{esc(excerpt[:180])}"><title>{esc(title)} — The Rife Report</title><link rel="stylesheet" href="/styles.css"></head><body class="journal-page">
<header class="site-header"><a class="wordmark" href="/" aria-label="Matt Rife home">MATT<span>RIFE</span><i>®</i></a><nav class="main-nav"><a href="/#shows">Shows</a><a href="/#watch">Watch</a><a href="/journal/">Journal</a><a href="/#shop">Shop</a></nav><a class="header-cta" href="/#shows">Get tickets ↗</a></header>
<section class="journal-page-hero"><p class="eyebrow">{esc(article.get('category', 'LATEST'))} · {esc(article.get('date', ''))}</p><h1>{esc(title)}</h1></section>
<main class="journal-article"><div class="journal-article-meta"><span>{esc(article.get('date', ''))}</span><span>{esc(source)}</span></div><p class="journal-lede">{esc(excerpt)}</p><p>This update is based on the source linked below. Event details, availability, pricing and other information can change; use the original event or publisher page for the latest confirmed information.</p><div class="journal-source-box"><div><small>ORIGINAL SOURCE</small><div>{esc(source)}</div></div><a href="{esc(source_url)}" target="_blank" rel="noopener noreferrer">Open source ↗</a></div><a class="journal-back" href="/journal/">← Back to The Rife Report</a></main>
<footer class="site-footer"><div class="footer-bottom"><span>© {__import__('datetime').datetime.now().year} MATT RIFE</span><span>STORIES LINK TO THEIR ORIGINAL SOURCES.</span><a href="/">Home ↗</a></div></footer></body></html>'''
    (dest / "index.html").write_text(page, encoding="utf-8")

# Keep the sitemap aligned with the generated journal and the production hostname supplied at build time.
sitemap_entries = [f"<url><loc>{SITE_URL}/</loc></url>", f"<url><loc>{SITE_URL}/journal/</loc></url>"]
for article in articles:
    slug = article.get("slug") or slugify(article.get("title"))
    sitemap_entries.append(f"<url><loc>{SITE_URL}/journal/{esc(slug)}/</loc></url>")
(DIST / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "".join(sitemap_entries) + "</urlset>\n", encoding="utf-8")

# Admin source is included in the repository but not deployed until Access has been enabled.
if PUBLISH_ADMIN:
    shutil.copytree(ROOT / "admin", DIST / "admin")

print(f"Built public site: {DIST / 'index.html'} ({(DIST / 'index.html').stat().st_size:,} bytes)")
print(f"Generated {len(articles)} journal pages; admin included: {PUBLISH_ADMIN}")

import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const ROOT = new URL('../', import.meta.url);
const readJSON = async (path) => JSON.parse(await readFile(new URL(path, ROOT), 'utf8'));
const writeJSON = async (path, value) => writeFile(new URL(path, ROOT), JSON.stringify(value, null, 2) + '\n');
const today = () => new Date().toISOString().slice(0, 10);
const slugify = (value = '') => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 72) || 'story';
const strip = (s = '') => s
  .replace(/<!\[CDATA\[|\]\]>/g, '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
  .replace(/&nbsp;|&#160;/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/\s+/g, ' ').trim();
const hash = (value) => createHash('sha1').update(value).digest('hex').slice(0, 10);

function parseRss(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(([, block]) => {
    const textTag = (name) => strip((block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`, 'i')) || [, ''])[1]);
    const sourceTag = (block.match(/<source\b[^>]*>([\s\S]*?)<\/source>/i) || [, ''])[1];
    const title = textTag('title');
    const url = textTag('link');
    const description = textTag('description');
    const pubDate = textTag('pubDate');
    const source = strip(sourceTag) || 'External coverage';
    const date = Number.isNaN(Date.parse(pubDate)) ? today() : new Date(pubDate).toISOString().slice(0, 10);
    if (!title || !url || !/matt\s+rife/i.test(`${title} ${description}`)) return null;
    if (!/^https:\/\//i.test(url)) return null;
    return {
      date,
      category: 'AROUND THE WEB',
      title: title.replace(/\s+-\s+[^-]+$/, '').trim(),
      excerpt: description.slice(0, 320),
      source,
      url,
      slug: `coverage-${slugify(title)}-${hash(url)}`
    };
  }).filter(Boolean);
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'MattRifeSiteContentRefresh/1.0 (+https://github.com/celebrity-profiles/matt-rife)' },
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
  return response.text();
}

function flattenStructuredData(value, output = []) {
  if (Array.isArray(value)) {
    for (const item of value) flattenStructuredData(item, output);
  } else if (value && typeof value === 'object') {
    output.push(value);
    for (const child of Object.values(value)) {
      if (child && typeof child === 'object') flattenStructuredData(child, output);
    }
  }
  return output;
}

function extractStructuredEvents(page) {
  const jsonBlocks = [...page.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const objects = [];
  for (const [, raw] of jsonBlocks) {
    try { flattenStructuredData(JSON.parse(raw.trim()), objects); }
    catch { /* A malformed JSON-LD block must not break the reviewed source list. */ }
  }

  const validUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && /(^|\.)((ticketmaster\.com)|(livenation\.com)|(suiterifeondeck\.com)|(officialmattrife\.com))$/i.test(url.hostname);
    } catch { return false; }
  };

  const events = [];
  for (const item of objects) {
    const types = Array.isArray(item['@type']) ? item['@type'] : [item['@type']];
    if (!types.some((type) => /event/i.test(String(type || '')))) continue;
    if (item.eventStatus && /cancelled/i.test(String(item.eventStatus))) continue;
    const start = item.startDate;
    const date = typeof start === 'string' ? new Date(start) : null;
    if (!date || Number.isNaN(date.getTime())) continue;
    const location = item.location || {};
    const address = location.address || {};
    const venue = strip(typeof location.name === 'string' ? location.name : '');
    const city = [address.addressLocality, address.addressRegion].filter(Boolean).join(', ');
    const ticketUrl = item.url || item.offers?.url || item.offers?.[0]?.url || '';
    if (!venue || !city || !validUrl(ticketUrl)) continue;
    const dateISO = date.toISOString().slice(0, 10);
    if (dateISO < today()) continue;
    events.push({
      date: dateISO,
      dateLabel: new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', timeZone: 'UTC' }).format(date).toUpperCase(),
      day: new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' }).format(date).toUpperCase(),
      time: '',
      venue,
      city,
      tour: strip(item.name || 'Stay Golden World Tour'),
      url: ticketUrl,
      status: 'Event listing',
      cta: 'View event'
    });
  }
  return events;
}

async function syncEvents() {
  const events = await readJSON('content/events.json');
  let discovered = [];
  try {
    const page = await fetchText('https://www.officialmattrife.com/');
    discovered = extractStructuredEvents(page);
  } catch (error) {
    console.warn(`Official tour source check failed: ${error.message}`);
  }

  const byUrl = new Map();
  // Existing entries are the reviewed source of truth: keep their direct links and manual labels.
  for (const event of events) {
    if (event.date >= today() && /^https:\/\/(www\.)?(ticketmaster\.com|suiterifeondeck\.com)\//i.test(event.url || '')) {
      byUrl.set(event.url, event);
    }
  }
  // Add only new JSON-LD event records that expose date, venue, city and an approved direct URL.
  for (const event of discovered) {
    if (!byUrl.has(event.url)) byUrl.set(event.url, event);
  }

  const current = [...byUrl.values()].sort((a, b) => a.date.localeCompare(b.date));
  if (current.length) await writeJSON('content/events.json', current);
  console.log(`Tour refresh retained ${events.length} reviewed rows and safely discovered ${discovered.length} structured event rows; ${current.length} future events remain.`);
}

async function syncJournal() {
  const previous = await readJSON('content/articles.json');
  const query = encodeURIComponent('"Matt Rife" (tour OR comedy OR show OR Netflix OR interview)');
  const feedUrl = `https://news.google.com/rss/search?q=${query}&hl=en-US&gl=US&ceid=US:en`;
  let fresh = [];
  try {
    fresh = parseRss(await fetchText(feedUrl));
    console.log(`Found ${fresh.length} relevant, publisher-linked news entries.`);
  } catch (error) {
    console.warn(`News feed unavailable: ${error.message}`);
  }

  const events = await readJSON('content/events.json');
  const eventNotes = events.slice(0, 5).map((event) => ({
    date: today(),
    category: 'TOUR NOTES',
    title: `On the road: ${event.city.split(',')[0]}`,
    excerpt: `The Stay Golden World Tour is currently listed for ${event.venue} in ${event.city} on ${event.dateLabel || event.date}. Use the linked event page for current ticket availability, venue policies and event-specific details.`,
    source: 'Official tour calendar · Event listing',
    url: event.url,
    slug: `tour-${slugify(event.city)}-${event.date}`
  }));

  const combined = [...fresh, ...eventNotes, ...previous];
  const seen = new Set();
  const merged = combined.filter((item) => {
    const key = (item.url || item.title || '').trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 18);

  await writeJSON('content/articles.json', merged);
  console.log(`Journal refreshed: ${merged.length} entries (${fresh.length} sourced headlines, ${eventNotes.length} event notes).`);
}

await syncEvents();
await syncJournal();

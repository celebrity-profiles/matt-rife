import eventSeed from "@/content/events.json";
import articleSeed from "@/content/articles.json";
import mediaSeed from "@/content/media.json";
import productSeed from "@/content/products.json";

export type TourEvent = {
  date: string;
  dateLabel: string;
  day: string;
  time: string;
  venue: string;
  city: string;
  tour: string;
  url: string;
  status: string;
  cta: string;
  endDate?: string;
};

export type JournalArticle = {
  date: string;
  category: string;
  title: string;
  excerpt: string;
  source: string;
  url: string;
  slug: string;
};

export type MediaPhoto = {
  title: string;
  image: string;
  fallback?: string;
  alt: string;
  source: string;
  sourceUrl: string;
  shape: "wide" | "portrait";
};

export type MediaVideo = {
  id: string;
  title: string;
  eyebrow: string;
  date: string;
  description: string;
  url: string;
  thumbnail: string;
};

export type Product = {
  name: string;
  price: string;
  category: "apparel" | "accessories" | "club";
  url: string;
  image: string;
  tag?: string;
  availability?: string;
  art?: string;
};

export const events = (eventSeed as TourEvent[]).slice().sort((a, b) => a.date.localeCompare(b.date));
export const articles = (articleSeed as JournalArticle[]).slice().sort((a, b) => b.date.localeCompare(a.date));
export const photos = mediaSeed.photos as MediaPhoto[];
export const videos = mediaSeed.videos as MediaVideo[];
export const youtubeChannel = mediaSeed.channel as string;
export const products = productSeed as Product[];
export const featuredVideo = videos[0];
export const siteUrl = "https://matt-rife-site.matt-rife.workers.dev";

export function formatDate(date: string, options?: Intl.DateTimeFormatOptions) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
    ...options
  });
}

export function getNextEvent(referenceDate = new Date()) {
  const today = referenceDate.toISOString().slice(0, 10);
  return events.find((event) => event.date >= today) ?? events[events.length - 1];
}
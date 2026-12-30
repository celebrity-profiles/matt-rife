export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { articles,siteUrl } from "@/lib/content";

export default function sitemap():MetadataRoute.Sitemap {
 const paths=["/","/shows/","/watch/","/media/","/about/","/shop/","/club-rife/","/passes/","/membership/","/faq/","/journal/"];
 const pages=paths.map(path=>({url:new URL(path,siteUrl).toString(),lastModified:new Date("2026-12-30T00:00:00Z"),changeFrequency:"weekly" as const,priority:path==="/"?1:0.7}));
 const stories=articles.map(article=>({url:new URL("/journal/"+article.slug+"/",siteUrl).toString(),lastModified:new Date(article.date+"T00:00:00Z"),changeFrequency:"monthly" as const,priority:0.5}));
 return [...pages,...stories];
}
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles,formatDate } from "@/lib/content";

export const dynamicParams=false;
export function generateStaticParams() {
 return articles.map(article=>({slug:article.slug}));
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
 const {slug}=await params;
 const article=articles.find(item=>item.slug===slug);
 if(!article)return {title:"Story not found"};
 return {title:article.title,description:article.excerpt,openGraph:{title:article.title,description:article.excerpt,type:"article"}};
}

export default async function JournalArticlePage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;
 const article=articles.find(item=>item.slug===slug);
 if(!article)notFound();
 return <article className="article-page section-wrap">
  <Link className="article-back" href="/journal/">← Back to the journal</Link>
  <div className="article-meta"><span>{article.category}</span><span>{formatDate(article.date)}</span></div>
  <h1>{article.title}</h1><p className="article-lead">{article.excerpt}</p>
  <div className="article-source-panel"><span>ORIGINAL SOURCE</span><strong>{article.source}</strong><a href={article.url} target="_blank" rel="noopener noreferrer">Continue to the original page <span aria-hidden="true">↗</span></a></div>
  <p className="article-context">This entry is a short, attributed update rather than a replacement for the original coverage or event listing. Follow the source link for the latest details and any changes.</p>
  <Link className="button button-dark" href="/journal/">More from the journal <span>↗</span></Link>
 </article>;
}
"use client";

import Link from "next/link";
import { useMemo,useState } from "react";
import { articles,formatDate } from "@/lib/content";

export function JournalExplorer() {
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("ALL");
  const categories=["ALL",...Array.from(new Set(articles.map(article=>article.category)))];
  const visible=useMemo(()=>{
    const needle=query.trim().toLowerCase();
    return articles.filter(article=>{
      const categoryMatch=category==="ALL"||article.category===category;
      const textMatch=!needle||[article.title,article.excerpt,article.source].join(" ").toLowerCase().includes(needle);
      return categoryMatch&&textMatch;
    });
  },[query,category]);

  return <>
    <div className="journal-tools">
      <div className="shop-filters" role="group" aria-label="Filter journal categories">
        {categories.map(item=><button type="button" key={item} onClick={()=>setCategory(item)} className={category===item?"filter-chip active":"filter-chip"}>{item}</button>)}
      </div>
      <label className="search-field"><span className="sr-only">Search journal stories</span><input type="search" placeholder="Search the journal" value={query} onChange={e=>setQuery(e.target.value)}/><span aria-hidden="true">⌕</span></label>
    </div>
    <div className="journal-grid">
      {visible.map(article=><article className="journal-card" key={article.slug}>
        <div className="journal-meta"><span>{article.category}</span><span>{formatDate(article.date,{month:"short",day:"numeric",year:"numeric"})}</span></div>
        <h3>{article.title}</h3><p>{article.excerpt}</p>
        <Link href={"/journal/"+article.slug+"/"}>Read story <span aria-hidden="true">↗</span></Link>
      </article>)}
      {!visible.length?<div className="empty-state"><strong>No stories match.</strong><span>Try another search or category.</span></div>:null}
    </div>
    <p className="fine-print">Journal entries identify their source and link back to the original publisher or official event destination.</p>
  </>;
}
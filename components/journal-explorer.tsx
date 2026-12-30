"use client";

import Link from "next/link";
import {useMemo,useState} from "react";
import {articles,formatDate} from "@/lib/content";

export function JournalExplorer() {
 const [query,setQuery]=useState(""),[category,setCategory]=useState("ALL");
 const categories=["ALL",...Array.from(new Set(articles.map(a=>a.category)))];
 const visible=useMemo(()=>articles.filter(a=>(category==="ALL"||a.category===category)&&[a.title,a.excerpt,a.source].join(" ").toLowerCase().includes(query.trim().toLowerCase())),[category,query]);
 return <>
  <div className="mb-8 flex flex-col gap-5 border-b border-ink/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
   <div className="flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`px-3 py-2.5 text-[9px] font-bold uppercase tracking-[.12em] ${c===category?"bg-ink text-paper":"border border-ink/15 hover:border-ink"}`}>{c}</button>)}</div>
   <input value={query} onChange={e=>setQuery(e.target.value)} aria-label="Search journal" placeholder="Search stories" className="h-11 border-b border-ink/25 bg-transparent text-sm outline-none placeholder:text-muted lg:w-64"/>
  </div>
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
   {visible.map((a,i)=><article key={a.slug} className="flex min-h-[290px] flex-col border border-ink/10 bg-white/30 p-6 transition hover:-translate-y-1 hover:bg-white/70 sm:p-7">
    <div className="flex items-center justify-between gap-3 text-[8px] font-bold uppercase tracking-[.14em] text-muted"><span className="text-ink">{a.category}</span><time>{formatDate(a.date,{month:"short",day:"numeric",year:"numeric"})}</time></div>
    <h3 className="mt-9 font-display text-2xl font-semibold leading-[1.05] tracking-[-.055em]">{a.title}</h3>
    <p className="mt-4 text-xs leading-6 text-ink/60">{a.excerpt}</p>
    <Link href={"/journal/"+a.slug+"/"} className="mt-auto inline-flex w-max items-center gap-3 border-b border-ink/25 pt-7 pb-2 text-[9px] font-bold uppercase tracking-[.13em]">Read story <span>↗</span></Link>
   </article>)}
  </div>
  {!visible.length?<p className="py-16 text-center font-display text-xl">No stories found.</p>:null}
 </>;
}
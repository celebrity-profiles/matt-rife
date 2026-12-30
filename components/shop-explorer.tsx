"use client";

import Image from "next/image";
import {useMemo,useState} from "react";
import {products,type Product} from "@/lib/content";

type Filter="all"|"apparel"|"accessories"|"club";
export function ShopExplorer({initial="all"}:{initial?:Filter}) {
 const [filter,setFilter]=useState<Filter>(initial),[query,setQuery]=useState(""),[sort,setSort]=useState("featured");
 const visible=useMemo(()=>{
  const q=query.trim().toLowerCase();
  const list=products.filter(p=>(filter==="all"||p.category===filter)&&(!q||[p.name,p.category,p.tag??""].join(" ").toLowerCase().includes(q)));
  if(sort==="low")list.sort((a,b)=>Number(a.price.replace(/[^0-9.]/g,""))-Number(b.price.replace(/[^0-9.]/g,"")));
  if(sort==="high")list.sort((a,b)=>Number(b.price.replace(/[^0-9.]/g,""))-Number(a.price.replace(/[^0-9.]/g,"")));
  return list;
 },[filter,query,sort]);
 const filters:[Filter,string][]=[["all","All pieces"],["apparel","Apparel"],["accessories","Accessories"],["club","Club Rife"]];
 return <div>
  <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
   <div className="flex flex-wrap gap-2">{filters.map(([value,label])=><button key={value} onClick={()=>setFilter(value)} className={`px-4 py-3 text-[10px] font-bold uppercase tracking-[.1em] transition ${filter===value?"bg-ink text-paper":"border border-ink/15 hover:border-ink"}`}>{label}</button>)}</div>
   <div className="flex flex-col gap-3 sm:flex-row">
    <input aria-label="Search products" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the collection" className="h-12 min-w-0 border-b border-ink/30 bg-transparent px-1 text-sm outline-none placeholder:text-muted sm:w-56"/>
    <select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)} className="h-12 border-b border-ink/30 bg-paper px-2 text-[10px] font-bold uppercase tracking-[.1em]"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
   </div>
  </div>
  <p className="mb-4 text-[9px] font-bold uppercase tracking-[.15em] text-muted">{visible.length} pieces in the edit</p>
  <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
   {visible.map((product:Product,i)=><article key={product.url} className="group">
    <a href={product.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/5] overflow-hidden bg-cream">
     <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 48vw, (max-width: 1024px) 31vw, 24vw" className="object-contain p-3 transition duration-500 group-hover:scale-[1.045] sm:p-6"/>
     {product.tag?<span className="absolute left-3 top-3 bg-paper px-2 py-1 text-[8px] font-bold uppercase tracking-[.1em]">{product.tag}</span>:null}
     <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-acid text-lg opacity-0 transition group-hover:opacity-100">↗</span>
    </a>
    <div className="flex flex-col gap-2 pt-4"><div className="flex items-start justify-between gap-2"><h3 className="max-w-[15rem] font-display text-sm font-semibold leading-snug tracking-[-.025em] sm:text-base">{product.name}</h3><strong className="shrink-0 text-xs">{product.price}</strong></div><p className="text-[9px] uppercase tracking-[.1em] text-muted">{product.availability??"View options in the official store"}</p><a className="mt-1 border-b border-ink/25 pb-2 text-[9px] font-bold uppercase tracking-[.12em] hover:border-ink" href={product.url} target="_blank" rel="noopener noreferrer">Shop this piece ↗</a></div>
   </article>)}
  </div>
  {!visible.length?<p className="py-14 text-center font-display text-xl">Nothing found. Try another filter.</p>:null}
  <p className="mt-9 text-[10px] leading-6 text-muted">Product prices and images are a curated snapshot. Live sizes, stock, shipping, taxes and checkout are controlled by the official Shopify store.</p>
 </div>;
}
"use client";

import Image from "next/image";
import { useMemo,useState } from "react";
import { products,type Product } from "@/lib/content";

type Filter="all"|"apparel"|"accessories"|"club";

export function ShopExplorer({initialCategory="all"}:{initialCategory?:Filter}) {
  const [filter,setFilter]=useState<Filter>(initialCategory);
  const [query,setQuery]=useState("");
  const [sort,setSort]=useState("featured");
  const visible=useMemo(()=>{
    const needle=query.trim().toLowerCase();
    const result=products.filter(product=>{
      const categoryMatch=filter==="all"||product.category===filter;
      const textMatch=!needle||[product.name,product.category,product.tag??""].join(" ").toLowerCase().includes(needle);
      return categoryMatch&&textMatch;
    });
    if(sort==="price-low")result.sort((a,b)=>Number(a.price.replace(/[^0-9.]/g,""))-Number(b.price.replace(/[^0-9.]/g,"")));
    if(sort==="price-high")result.sort((a,b)=>Number(b.price.replace(/[^0-9.]/g,""))-Number(a.price.replace(/[^0-9.]/g,"")));
    return result;
  },[filter,query,sort]);
  const filters:{label:string;value:Filter}[]=[{label:"All",value:"all"},{label:"Apparel",value:"apparel"},{label:"Accessories",value:"accessories"},{label:"Club Rife",value:"club"}];

  return <>
    <div className="shop-tools">
      <div className="shop-filters" role="group" aria-label="Filter merchandise">{filters.map(item=><button key={item.value} type="button" className={filter===item.value?"filter-chip active":"filter-chip"} onClick={()=>setFilter(item.value)}>{item.label}</button>)}</div>
      <div className="shop-search-sort">
        <label className="search-field shop-search-wrap"><span className="sr-only">Search the collection</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the collection"/><span aria-hidden="true">⌕</span></label>
        <label className="sort-field"><span className="sr-only">Sort products</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label>
      </div>
    </div>
    <p className="results-line" aria-live="polite">{visible.length} {visible.length===1?"ITEM":"ITEMS"} IN THE COLLECTION</p>
    <div className="product-grid">
      {visible.map((product:Product)=><article className="product-card" key={product.url}>
        <a className="product-image" href={product.url} target="_blank" rel="noopener noreferrer" aria-label={"View "+product.name+" in the official store"}>
          <Image src={product.image} alt={product.name} width={900} height={900} sizes="(max-width: 650px) 90vw, (max-width: 900px) 45vw, 28vw"/>
          {product.tag?<span className="product-label">{product.tag}</span>:null}
        </a>
        <div className="product-info"><div><h3>{product.name}</h3><strong>{product.price}</strong></div><p>{product.availability??"See the official store for current details."}</p><a className="product-link" href={product.url} target="_blank" rel="noopener noreferrer">View in official store <span>↗</span></a></div>
      </article>)}
      {!visible.length?<div className="empty-state"><strong>No products found.</strong><span>Try another search or category.</span></div>:null}
    </div>
    <p className="fine-print">Listings and prices are snapshots. Product options, sizes, inventory, shipping, tax and checkout are controlled by the official Shopify store.</p>
  </>;
}
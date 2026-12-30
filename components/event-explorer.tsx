"use client";

import {useMemo,useState} from "react";
import {events,formatDate,type TourEvent} from "@/lib/content";

function EventCard({event,index}:{event:TourEvent;index:number}) {
 return <article className="group grid gap-4 border-b border-ink/10 py-6 transition md:grid-cols-[100px_1fr_190px_150px] md:items-center md:gap-7 md:py-7">
  <div className="flex items-center gap-3 md:block"><span className="font-display text-xs font-bold text-muted">0{index+1}</span><div className="font-display text-xl font-bold tracking-[-.06em] md:mt-1 md:text-2xl">{event.dateLabel}</div></div>
  <div><h3 className="font-display text-xl font-semibold tracking-[-.045em] transition group-hover:text-muted sm:text-2xl">{event.venue}</h3><p className="mt-1 text-xs text-muted">{event.tour}</p></div>
  <div><p className="text-sm font-semibold">{event.city}</p><p className="mt-1 text-[10px] uppercase tracking-[.12em] text-muted">{formatDate(event.date,{weekday:"short",month:"short",day:"numeric"})} · {event.time}</p></div>
  <a href={event.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-ink px-4 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-paper transition hover:bg-acid hover:text-ink">{event.cta}<span>↗</span></a>
 </article>;
}

export function EventExplorer() {
 const [query,setQuery]=useState("");
 const [scope,setScope]=useState<"upcoming"|"all">("upcoming");
 const today=new Date().toISOString().slice(0,10);
 const filtered=useMemo(()=>{
  const q=query.trim().toLowerCase();
  return events.filter(item=>{
   const range=scope==="all"||item.date>=today;
   const text=[item.venue,item.city,item.tour,item.status].join(" ").toLowerCase();
   return range&&(!q||text.includes(q));
  });
 },[query,scope,today]);
 return <div>
  <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
   <div className="flex gap-2">
    <button onClick={()=>setScope("upcoming")} className={`px-4 py-3 text-[10px] font-bold uppercase tracking-[.12em] ${scope==="upcoming"?"bg-acid text-ink":"border border-ink/15 text-ink"}`}>Upcoming</button>
    <button onClick={()=>setScope("all")} className={`px-4 py-3 text-[10px] font-bold uppercase tracking-[.12em] ${scope==="all"?"bg-acid text-ink":"border border-ink/15 text-ink"}`}>All dates</button>
   </div>
   <label className="flex h-12 items-center gap-3 border-b border-ink/35 md:w-80"><span className="text-xl">⌕</span><input aria-label="Search shows" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search city, venue or tour" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"/></label>
  </div>
  <div className="flex justify-between border-y border-ink/30 py-3 text-[9px] font-bold uppercase tracking-[.15em] text-muted"><span>{filtered.length} listed {filtered.length===1?"date":"dates"}</span><span className="hidden sm:inline">Ticketing is handled by each event partner</span></div>
  {filtered.length?filtered.map((item,i)=><EventCard key={item.date+item.venue} event={item} index={i}/>):<p className="py-14 text-center font-display text-xl">No dates match that search.</p>}
  <p className="mt-6 text-[10px] leading-6 text-muted">Dates, prices, seat maps and availability may change. The linked event page is the source of truth for ticket inventory and event terms.</p>
 </div>;
}
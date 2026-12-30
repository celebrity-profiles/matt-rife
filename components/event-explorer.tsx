"use client";

import { useMemo,useState } from "react";
import { events,formatDate,type TourEvent } from "@/lib/content";

function EventRow({event}:{event:TourEvent}) {
  const date=formatDate(event.date,{weekday:"short",month:"short",day:"numeric"});
  return <article className="event-row">
    <div className="event-date"><strong>{event.dateLabel}</strong><span>{event.day}</span></div>
    <div className="event-name"><strong>{event.venue}</strong><span>{event.tour}</span></div>
    <div className="event-place"><strong>{event.city}</strong><span>{date} · {event.time}</span></div>
    <a className="event-ticket" href={event.url} target="_blank" rel="noopener noreferrer">{event.cta} <span aria-hidden="true">↗</span></a>
  </article>;
}

export function EventExplorer() {
  const [query,setQuery]=useState("");
  const [range,setRange]=useState<"upcoming"|"all">("upcoming");
  const today=new Date().toISOString().slice(0,10);
  const filtered=useMemo(()=> {
    const needle=query.trim().toLowerCase();
    return events.filter((event)=>{
      const upcoming=event.date>=today;
      const inRange=range==="all"||upcoming;
      const haystack=[event.venue,event.city,event.tour,event.dateLabel,event.status].join(" ").toLowerCase();
      return inRange&&(!needle||haystack.includes(needle));
    });
  },[query,range,today]);

  return <div className="event-explorer">
    <div className="explorer-toolbar event-explorer-toolbar">
      <div className="range-tabs" role="group" aria-label="Event date filter">
        <button type="button" className={range==="upcoming"?"range-tab active":"range-tab"} onClick={()=>setRange("upcoming")}>Upcoming</button>
        <button type="button" className={range==="all"?"range-tab active":"range-tab"} onClick={()=>setRange("all")}>All listed dates</button>
      </div>
      <label className="search-field"><span className="sr-only">Search events by city, venue or tour</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search city, venue or tour"/><span aria-hidden="true">⌕</span></label>
    </div>
    <div className="show-toolbar"><span>{filtered.length} {filtered.length===1?"LISTED DATE":"LISTED DATES"}</span><span>BOOK WITH THE EVENT'S TICKETING PARTNER</span></div>
    <div className="events-list" aria-live="polite">
      {filtered.length?filtered.map(event=><EventRow key={event.date+event.venue} event={event}/>):<div className="empty-state"><strong>No dates match that search.</strong><span>Try another city, venue or tour name.</span></div>}
    </div>
    <p className="fine-print">Dates, prices, seating, availability and event policies can change. Confirm all details with the linked official ticketing destination before purchase.</p>
  </div>;
}
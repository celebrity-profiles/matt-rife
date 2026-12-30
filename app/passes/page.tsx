import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { events } from "@/lib/content";

export const metadata:Metadata={title:"Tickets, VIP & Experiences",description:"Understand general tickets, event-specific VIP packages and the Suite Rife on Deck experience."};
const homecoming=events.find(event=>event.venue==="Ohio Stadium");

export default function PassesPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> MAKE A NIGHT OF IT</p><h1>MORE THAN<br/><em>A SEAT.</em></h1><p className="page-intro">Choose the kind of night you want. Standard tickets, VIP upgrades and travel experiences are managed by their respective event partners.</p></section>
  <section className="passes-section section-wrap page-section"><SectionHeading eyebrow="WAYS TO EXPERIENCE THE SHOW" title="THREE WAYS TO" accent="GET IN." aside="Not every event offers the same package. Always follow the individual event listing for exact availability, inclusions and terms."/>
   <div className="pass-grid">
    <article className="pass-card pass-standard"><div className="pass-top"><span>01 / THE SHOW</span><span>GENERAL</span></div><div className="pass-icon">✳</div><h3>THE NIGHT<br/>OUT</h3><p>Find a city and book through the event's official ticketing partner. Seat options, fees and entry requirements are listed there.</p><a href="https://www.ticketmaster.com/artist/2431961" target="_blank" rel="noopener noreferrer">Browse tickets <span>↗</span></a></article>
    <article className="pass-card pass-vip"><div className="pass-top"><span>02 / THE UPGRADE</span><span>VIP</span></div><div className="pass-icon">✧</div><h3>MAKE IT<br/>GOLDEN.</h3><p>VIP and premium packages vary by show. Only the event listing can confirm current availability and exactly what is included.</p>{homecoming?<a href={homecoming.url} target="_blank" rel="noopener noreferrer">View Homecoming options <span>↗</span></a>:<a href="https://www.ticketmaster.com/artist/2431961" target="_blank" rel="noopener noreferrer">Check event listings <span>↗</span></a>}</article>
    <article className="pass-card pass-cruise"><div className="pass-top"><span>03 / AT SEA</span><span>EXPERIENCE</span></div><div className="pass-icon">〰</div><h3>SUITE RIFE<br/>ON DECK.</h3><p>A comedy cruise experience listed on the tour calendar, departing from Miami. Review its official site for sailing details and availability.</p><a href="https://www.suiterifeondeck.com/" target="_blank" rel="noopener noreferrer">Explore the experience <span>↗</span></a></article>
   </div>
   <p className="fine-print">No tickets or passes are sold here. All purchases, prices, VIP inclusions, travel arrangements and terms are confirmed by the event or experience provider.</p>
  </section>
 </div>;
}
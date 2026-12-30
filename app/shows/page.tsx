import type { Metadata } from "next";
import { EventExplorer } from "@/components/event-explorer";
import { SectionHeading } from "@/components/section-heading";
import { events } from "@/lib/content";

export const metadata:Metadata={title:"Tour Dates & Tickets",description:"Browse the listed Stay Golden World Tour dates and continue to each event's official ticketing page."};

export default function ShowsPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> THE ROAD AHEAD · {events.length} LISTED EVENTS</p><h1>COME OUT.<br/><em>LET'S GET LOUD.</em></h1><p className="page-intro">New cities, familiar faces and stories that probably should have stayed in the group chat. Find a date and follow its official ticket link.</p></section>
  <section className="shows-section section-wrap page-section"><SectionHeading eyebrow="STAY GOLDEN WORLD TOUR" title="FIND YOUR" accent="CITY." aside="Search by venue, city or tour. Ticket prices, seat maps, fees, age guidance and event policies are confirmed with the ticketing partner."/><EventExplorer/></section>
  <section className="page-note-band"><div><span className="eyebrow eyebrow-light">GOOD TO KNOW</span><h2>THE EVENT PAGE<br/><em>HAS THE DETAILS.</em></h2></div><p>Ticket availability can change without notice. This site does not sell tickets or collect payment. Your selected event page is the source of truth for inventory, pricing and entry requirements.</p></section>
 </div>;
}
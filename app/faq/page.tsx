import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata:Metadata={title:"Frequently Asked Questions",description:"Answers about Matt Rife event tickets, VIP options, merchandise, media and memberships."};
const faqs=[
 ["Where do I buy tickets?","Choose a show and follow its ticket link. Checkout, seat maps, fees and event policies are handled by the event's official ticketing partner."],
 ["Are VIP or premium passes available for every show?","No. VIP options and inclusions vary by event. Only the linked event listing can confirm current availability, pricing and package details."],
 ["How do I buy merchandise?","Product pages open the official Matt Rife store. Product options, inventory, shipping, taxes and checkout are managed there. Use the Bag link to view the Shopify cart."],
 ["When do paid memberships open?","Membership plans are being prepared. No recurring payments are collected on this website until pricing, benefits, billing and cancellation terms are approved and a payment provider is connected."],
 ["Can I watch videos on this website?","Yes. Selected YouTube videos can be played in the Watch room and Media room. You can also open the verified YouTube channel for the full catalogue."],
 ["Where do the photos come from?","The Media room contains selected public tour and campaign imagery. Captions credit the source and link to the original publisher or campaign page."],
 ["Can I buy from this website directly?","This website does not process ticket or merchandise payments. Ticket links open the relevant event partner, and product links open the official Shopify store."],
 ["Is this the official Matt Rife website?","No. This is an independent fan experience. It organises public tour, media and store links for convenience; official providers remain the source of truth for events and purchases."]
];

export default function FAQPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> GOOD TO KNOW</p><h1>THE<br/><em>DETAILS.</em></h1><p className="page-intro">Quick answers about tickets, the store, media and membership previews. Need the live details? Follow the official provider link on the relevant page.</p></section>
  <section className="faq-section section-wrap page-section"><SectionHeading eyebrow="FREQUENTLY ASKED" title="THE ANSWERS" accent="YOU NEED." aside="Open a question to read the details. The links on this site always direct you to the relevant ticketing, store or media provider."/><div className="faq-list">
   {faqs.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
  </div></section>
 </div>;
}
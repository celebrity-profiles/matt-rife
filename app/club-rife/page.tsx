import type { Metadata } from "next";
import Image from "next/image";
import { ShopExplorer } from "@/components/shop-explorer";
import { SectionHeading } from "@/components/section-heading";

export const metadata:Metadata={title:"Club Rife",description:"Explore the Club Rife collection from the official Matt Rife store."};

export default function ClubRifePage() {
 return <div className="page-shell">
  <section className="club-page-hero"><div className="club-page-art"><Image src="/media/product-club-tee.webp" alt="Club Rife tee from the official store" fill sizes="(max-width: 700px) 100vw, 55vw"/></div><div className="club-page-copy"><p className="eyebrow eyebrow-light">THE INNER CIRCLE · OFFICIAL COLLECTION</p><div className="club-mark">CLUB<br/><span>RIFE</span><i>®</i></div><p>A distinct collection for the people who know. Explore the official Club Rife pieces and stay close to show announcements and new drops.</p><a className="button button-acid" href="https://shop.mattrifeofficial.com/collections/club-rife" target="_blank" rel="noopener noreferrer">Explore Club Rife <span>↗</span></a></div></section>
  <section className="shop-section section-wrap page-section"><SectionHeading eyebrow="THE CLUB RIFE EDIT" title="THE DETAILS" accent="MATTER." aside="Browse the featured Club Rife pieces. Sizes and stock are confirmed on each live product page."/><ShopExplorer initialCategory="club"/></section>
 </div>;
}
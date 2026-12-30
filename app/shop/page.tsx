import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ShopExplorer } from "@/components/shop-explorer";

export const metadata:Metadata={title:"Shop the Stay Golden Collection",description:"Browse selected products from the Matt Rife official store."};

export default function ShopPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> THE OFFICIAL COLLECTION · SHOPIFY</p><h1>TAKE THE<br/><em>GOOD STUFF.</em></h1><p className="page-intro">A selected edit from the Stay Golden tour and Club Rife collections. Choose an item to view live options in the official store.</p></section>
  <section className="shop-section section-wrap page-section"><SectionHeading eyebrow="MERCHANDISE EDIT" title="FIND YOUR" accent="FAVOURITE." aside="Search by name, filter by collection or sort the featured items. Product pages open directly in the official Shopify store."/><ShopExplorer/><div className="shop-page-actions"><a className="button button-dark" href="https://shop.mattrifeofficial.com/" target="_blank" rel="noopener noreferrer">Shop the full store <span>↗</span></a><a className="text-link" href="https://shop.mattrifeofficial.com/cart" target="_blank" rel="noopener noreferrer">Open your bag <span>↗</span></a></div></section>
 </div>;
}
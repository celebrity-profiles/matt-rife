import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata:Metadata={title:"Membership Preview",description:"Preview the planned fan membership tiers and follow the official channels for confirmed updates."};

export default function MembershipPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> A CLOSER CONNECTION</p><h1>YOUR FRONT ROW.<br/><em>YOUR WAY.</em></h1><p className="page-intro">A fan programme concept built around early news, limited drops and premium event experiences. Paid enrolment stays off until benefits, pricing, billing and terms are formally confirmed.</p></section>
  <section className="membership-section section-wrap page-section"><SectionHeading eyebrow="MEMBERSHIP PREVIEW" title="CHOOSE YOUR" accent="LEVEL." aside="These are presentation concepts, not active subscriptions. No recurring payments are collected on this website."/>
   <div className="membership-grid">
    <article className="membership-card membership-free"><div className="membership-meta"><span>01 / THE START</span><span>FREE</span></div><div className="membership-symbol">✳</div><h3>THE<br/>LIST.</h3><p>Tour announcements, merchandise drops and selected updates from the road.</p><a href="https://mattrifeofficial.com/" target="_blank" rel="noopener noreferrer">Join the official mailing list <span>↗</span></a></article>
    <article className="membership-card membership-golden"><div className="membership-meta"><span>02 / THE INNER CIRCLE</span><span>COMING SOON</span></div><div className="membership-symbol">✧</div><h3>GOLDEN<br/>INSIDER.</h3><p>Proposed monthly membership with early news, members-only merchandise drops and occasional digital extras. Final benefits and price are not yet confirmed.</p><span className="membership-status">MEMBERSHIP PREVIEW</span></article>
    <article className="membership-card membership-premium"><div className="membership-meta"><span>03 / THE UPGRADE</span><span>COMING SOON</span></div><div className="membership-symbol">✧</div><h3>PREMIUM<br/>ACCESS.</h3><p>Planned premium tier for priority updates and select experiences. Any VIP or meet-and-greet offer will be confirmed per event.</p><span className="membership-status">PREMIUM PASS PREVIEW</span></article>
   </div>
   <p className="fine-print">Paid memberships are not open. Final prices, benefits, renewal and cancellation terms and a connected checkout provider are required before enrolment can begin.</p>
  </section>
 </div>;
}
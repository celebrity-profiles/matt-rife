import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";

export const metadata:Metadata={title:"About Matt Rife",description:"A profile hub for Matt Rife's stand-up, acting, writing, live shows and official channels."};

export default function AboutPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> THE PERSON BEHIND THE MIC</p><h1>BUILT FOR<br/><em>THE ROOM.</em></h1><p className="page-intro">Stand-up, quick crowd work and an unpredictable energy on stage. Explore the live show, screen projects, writing and public channels.</p></section>
  <section className="about-feature section-wrap">
   <div className="about-feature-image"><Image src="/media/live-portrait.jpg" alt="Matt Rife portrait from a live appearance" fill sizes="(max-width: 750px) 90vw, 42vw"/></div>
   <div className="about-feature-copy"><p className="eyebrow">COMEDY · ACTING · WRITING</p><h2>LIVE AND<br/><em>UNFILTERED.</em></h2><p>Matt Rife is a stand-up comedian, actor and author. His live performances centre on stand-up and audience interaction, with tour dates and video releases providing different ways to follow the work.</p><p>This site brings together a selected guide to the tour, media, journal updates and merchandise. It is an independent fan experience; external links take you to the relevant official platform or publisher.</p><a className="text-link" href="https://www.simonandschuster.com/books/Your-Moms-Gonna-Love-Me/Matt-Rife/9781668060414" target="_blank" rel="noopener noreferrer">Explore the book · Your Mom's Gonna Love Me <span>↗</span></a></div>
  </section>
  <section className="about-links-section section-wrap"><SectionHeading eyebrow="FOLLOW THE PUBLIC CHANNELS" title="STAY IN" accent="THE LOOP." aside="For announcements, uploads and social updates, use the public accounts linked below."/><div className="official-link-grid">
   <a href="https://www.instagram.com/mattrife/" target="_blank" rel="noopener noreferrer"><span>01 / SOCIAL</span><strong>Instagram</strong><b>↗</b></a>
   <a href="https://www.youtube.com/@MattRifeComedy" target="_blank" rel="noopener noreferrer"><span>02 / VIDEO</span><strong>YouTube</strong><b>↗</b></a>
   <a href="https://www.tiktok.com/@matt_rife" target="_blank" rel="noopener noreferrer"><span>03 / SHORT FORM</span><strong>TikTok</strong><b>↗</b></a>
   <a href="https://mattrifeofficial.com/" target="_blank" rel="noopener noreferrer"><span>04 / TOUR</span><strong>Official website</strong><b>↗</b></a>
  </div></section>
 </div>;
}
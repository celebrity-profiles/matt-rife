import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { JournalExplorer } from "@/components/journal-explorer";
import { articles } from "@/lib/content";

export const metadata:Metadata={title:"Journal & Updates",description:"Tour notes, official announcements and selected coverage with links to original sources."};

export default function JournalPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> THE LATEST · {articles.length} STORIES</p><h1>THE <em>RIFE</em><br/>REPORT.</h1><p className="page-intro">Tour notes, official announcements and selected coverage from around the comedy world. Every entry identifies its source and links back to the original page.</p></section>
  <section className="journal-section section-wrap page-section"><SectionHeading eyebrow="THE ARCHIVE" title="WHAT'S" accent="HAPPENING." aside="Search the archive or filter stories by category. New verified entries can be added through the content files and refresh workflow."/><JournalExplorer/></section>
 </div>;
}
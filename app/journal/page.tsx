import type {Metadata} from "next";
import {PageHero} from "@/components/page-hero";
import {SectionTitle} from "@/components/section-title";
import {JournalExplorer} from "@/components/journal-explorer";
import {articles} from "@/lib/content";
export const metadata:Metadata={title:"The Rife Report",description:"Tour notes, official updates and selected coverage with source links."};
export default function JournalPage(){return <><PageHero eyebrow={`The latest · ${articles.length} stories`} title="THE RIFE" accent="REPORT." copy="Tour notes, official announcements and selected coverage. Each entry identifies its source and leads back to the original page."/><section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-[5vw]"><SectionTitle eyebrow="The archive" title="WHAT'S" accent="HAPPENING." copy="Search the archive or filter stories by category."/><JournalExplorer/></section></>}

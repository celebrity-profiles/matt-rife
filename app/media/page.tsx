import type {Metadata} from "next";
import {PageHero} from "@/components/page-hero";
import {SectionTitle} from "@/components/section-title";
import {MediaGallery,VideoGrid} from "@/components/media-explorer";
import {photos,videos} from "@/lib/content";
export const metadata:Metadata={title:"Media room",description:"A photo wall and selected video highlights with source credits."};
export default function MediaPage(){return <><PageHero eyebrow={`The media room · ${photos.length} photos · ${videos.length} videos`} title="IN THE" accent="FRAME." copy="Selected tour imagery, campaign artwork and public videos. Open a photograph for a closer look or choose a clip to play."/><section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-[5vw]"><SectionTitle eyebrow="The photo wall" title="STILLS FROM" accent="THE ROAD." copy="Image captions identify the source and link to the originating publisher or campaign."/><MediaGallery/></section><section className="bg-cream"><div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-[5vw]"><SectionTitle eyebrow="Watch the latest" title="MOTION" accent="PICTURES." copy="Play selected videos here or open the original YouTube page."/><VideoGrid/></div></section></>}

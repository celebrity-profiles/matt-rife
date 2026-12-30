import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { MediaGallery,VideoGrid } from "@/components/media-explorer";
import { photos,videos } from "@/lib/content";

export const metadata:Metadata={title:"Media Room",description:"Explore selected Matt Rife tour photography and video highlights with source credits."};

export default function MediaPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> THE MEDIA ROOM · {photos.length} PHOTOS · {videos.length} VIDEOS</p><h1>IN THE<br/><em>FRAME.</em></h1><p className="page-intro">Selected tour imagery and videos from public channels, campaign pages and credited publishers. Open a photo to view it larger, or choose a clip to play it here.</p></section>
  <section className="media-room section-wrap page-section"><SectionHeading eyebrow="THE PHOTO WALL" title="STILLS FROM" accent="THE ROAD." aside="Photo captions identify the source and link back to the original publisher or campaign page."/><MediaGallery/></section>
  <section className="media-room section-wrap page-section media-video-section"><SectionHeading eyebrow="WATCH THE LATEST" title="MOTION" accent="PICTURES." aside="Video playback is embedded from the public YouTube channel. Select a card to open the player."/><VideoGrid/></section>
 </div>;
}
import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { VideoGrid } from "@/components/media-explorer";
import { featuredVideo,videos,youtubeChannel } from "@/lib/content";

export const metadata:Metadata={title:"Watch",description:"Watch selected Matt Rife videos and crowd-work moments from the verified YouTube channel."};

export default function WatchPage() {
 return <div className="page-shell">
  <section className="page-hero section-wrap"><p className="eyebrow"><span className="eyebrow-line"/> THE WATCH ROOM · OFFICIAL CHANNEL</p><h1>YOU HAD TO<br/><em>BE THERE.</em></h1><p className="page-intro">Crowd work, clips from the road and the moments that never make it into the recap. Watch here or head to the verified channel for more.</p></section>
  <section className="watch-feature-section"><div className="watch-feature-copy"><p className="eyebrow eyebrow-light">LATEST UPLOAD · {featuredVideo.date}</p><h2>{featuredVideo.title}</h2><p>{featuredVideo.description}</p><a className="button button-light" href={youtubeChannel} target="_blank" rel="noopener noreferrer">Open YouTube channel <span>↗</span></a></div><div className="watch-feature-player"><iframe src={"https://www.youtube-nocookie.com/embed/"+featuredVideo.id+"?rel=0"} title={featuredVideo.title+" — Matt Rife"} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div></section>
  <section className="media-room section-wrap page-section"><SectionHeading eyebrow="CLIPS FROM THE CHANNEL" title="MORE TO" accent="WATCH." aside="Select a clip to play it in the viewer. Videos are embedded from YouTube; the original channel remains the home for the full catalogue."/><VideoGrid items={videos.filter(video=>video.id!==featuredVideo.id)}/></section>
 </div>;
}
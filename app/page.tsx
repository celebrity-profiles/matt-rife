import Image from "next/image";
import Link from "next/link";
import {PageHero} from "@/components/page-hero";
import {SectionTitle} from "@/components/section-title";
import {events,articles,products,nextEvent,featuredVideo,formatDate} from "@/lib/content";

export default function HomePage() {
 const show=nextEvent(),story=articles[0];
 return <>
  <section className="relative overflow-hidden bg-paper">
   <div className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-14 pt-14 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:items-center md:gap-5 md:py-20 lg:px-[5vw] lg:py-24">
    <div className="relative z-10">
     <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em]"><span className="h-px w-8 bg-ink"/>The Stay Golden World Tour · 2026—27</p>
     <h1 className="max-w-4xl font-display text-[clamp(4rem,10vw,9.5rem)] font-bold leading-[.79] tracking-[-.105em]">GOOD<br/>TIMES.<br/><em className="not-italic text-muted">BAD</em><br/>INFLUENCE.</h1>
     <p className="mt-8 max-w-md text-sm leading-7 text-ink/65 sm:text-base">Stand-up, quick crowd work and a live show that never runs exactly the same way twice. Find your city and get in the room.</p>
     <div className="mt-8 flex flex-wrap items-center gap-5"><Link href="/shows/" className="inline-flex items-center gap-10 bg-ink px-6 py-4 text-[10px] font-bold uppercase tracking-[.12em] text-paper transition hover:bg-acid hover:text-ink">Find a show <span>↗</span></Link><Link href="/watch/" className="border-b border-ink pb-2 text-[10px] font-bold uppercase tracking-[.12em]">Watch the latest ↗</Link></div>
     <div className="mt-14 flex max-w-xl justify-between border-t border-ink/20 pt-4 text-[8px] font-bold uppercase tracking-[.15em] text-muted"><span>Stand-up · Crowd work · No filter</span><span>01 / Stay Golden</span></div>
    </div>
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[600px] md:ml-auto md:aspect-[4/5]">
     <div className="absolute inset-0 translate-x-3 translate-y-3 bg-acid"/>
     <div className="absolute inset-0 overflow-hidden bg-cream"><Image src="/media/tour-portrait.jpg" alt="Matt Rife tour portrait" fill priority sizes="(max-width: 768px) 94vw, 48vw" className="object-cover object-center"/></div>
     <div className="absolute -right-2 top-5 grid h-28 w-28 rotate-6 place-content-center rounded-full bg-acid text-center sm:-right-7 sm:h-36 sm:w-36"><span className="text-[9px] font-bold uppercase tracking-[.18em]">Stay</span><strong className="font-display text-2xl font-bold tracking-[-.08em] sm:text-3xl">GOLDEN</strong><span className="mt-1 text-[7px] font-bold uppercase tracking-[.18em]">World tour</span></div>
     <div className="absolute bottom-4 left-4 bg-ink px-4 py-3 text-[8px] font-bold uppercase tracking-[.17em] text-paper">On stage · In your city</div>
    </div>
   </div>
  </section>

  <section className="bg-acid">
   <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center lg:px-[5vw]">
    <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[.18em]"><span className="h-2 w-2 rounded-full bg-ink"/> Next up</div>
    <div className="md:ml-6"><p className="font-display text-xl font-bold tracking-[-.04em]">{show.dateLabel} · {show.venue}</p><p className="text-xs text-ink/65">{show.city} · {show.tour}</p></div>
    <Link href="/shows/" className="inline-flex items-center gap-6 border-b border-ink pb-2 text-[9px] font-bold uppercase tracking-[.13em] md:ml-auto">All tour dates ↗</Link>
   </div>
  </section>

  <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-[5vw]">
   <SectionTitle eyebrow="Explore the site" title="PICK YOUR" accent="FRONT ROW." copy="A separate space for every part of the experience. Find a live date, open the watch room, browse the photo wall or get into the collection."/>
   <div className="grid gap-4 md:grid-cols-2">
    <Link href="/shows/" className="group relative flex min-h-[310px] flex-col justify-between overflow-hidden bg-ink p-6 text-paper sm:min-h-[380px] sm:p-9">
     <Image src="/media/tour-poster.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-35 transition duration-700 group-hover:scale-105 group-hover:opacity-50"/>
     <span className="relative text-[9px] font-bold uppercase tracking-[.17em] text-acid">01 / The road ahead</span><div className="relative"><h3 className="font-display text-5xl font-bold leading-[.85] tracking-[-.08em] sm:text-6xl">FIND YOUR<br/>NEXT SHOW.</h3><span className="mt-6 inline-block border-b border-acid pb-2 text-[9px] font-bold uppercase tracking-[.15em]">Explore tour dates ↗</span></div>
    </Link>
    <Link href="/watch/" className="group relative flex min-h-[310px] flex-col justify-between overflow-hidden bg-[#343630] p-6 text-paper sm:min-h-[380px] sm:p-9">
     <Image src={featuredVideo.thumbnail} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-40 transition duration-700 group-hover:scale-105 group-hover:opacity-60"/>
     <span className="relative text-[9px] font-bold uppercase tracking-[.17em] text-acid">02 / Front row feeling</span><div className="relative"><h3 className="font-display text-5xl font-bold leading-[.85] tracking-[-.08em] sm:text-6xl">WATCH THE<br/>LATEST CLIPS.</h3><span className="mt-6 inline-block border-b border-acid pb-2 text-[9px] font-bold uppercase tracking-[.15em]">Enter the watch room ↗</span></div>
    </Link>
    <Link href="/media/" className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-cream p-6 sm:min-h-[330px] sm:p-9">
     <Image src="/media/live-portrait.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-35 transition duration-700 group-hover:scale-105 group-hover:opacity-50"/>
     <span className="relative text-[9px] font-bold uppercase tracking-[.17em]">03 / The media room</span><div className="relative"><h3 className="font-display text-5xl font-bold leading-[.85] tracking-[-.08em] sm:text-6xl">IN THE<br/>FRAME.</h3><span className="mt-6 inline-block border-b border-ink pb-2 text-[9px] font-bold uppercase tracking-[.15em]">Open the gallery ↗</span></div>
    </Link>
    <Link href="/journal/" className="group flex min-h-[280px] flex-col justify-between bg-acid p-6 sm:min-h-[330px] sm:p-9">
     <span className="text-[9px] font-bold uppercase tracking-[.17em]">04 / The latest</span><div><p className="mb-4 text-[9px] font-bold uppercase tracking-[.16em]">The Rife Report</p><h3 className="font-display text-5xl font-bold leading-[.85] tracking-[-.08em] sm:text-6xl">STAY IN<br/>THE LOOP.</h3><span className="mt-6 inline-block border-b border-ink pb-2 text-[9px] font-bold uppercase tracking-[.15em]">Read the journal ↗</span></div>
    </Link>
   </div>
  </section>

  <section className="bg-cream">
   <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-[5vw]">
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><SectionTitle eyebrow="The official collection" title="TAKE THE" accent="GOOD STUFF." copy="Tour pieces, everyday essentials and Club Rife favourites."/><Link href="/shop/" className="mb-10 inline-flex border-b border-ink pb-2 text-[9px] font-bold uppercase tracking-[.14em]">Shop the collection ↗</Link></div>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">{products.slice(0,3).map(p=><article key={p.url} className="group"><a href={p.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/5] overflow-hidden bg-paper"><Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 48vw, 30vw" className="object-contain p-4 transition duration-500 group-hover:scale-105 sm:p-7"/></a><div className="flex justify-between gap-2 pt-4"><h3 className="max-w-52 font-display text-sm font-semibold sm:text-base">{p.name}</h3><strong className="text-xs">{p.price}</strong></div></article>)}</div>
   </div>
  </section>

  <section className="bg-ink text-paper">
   <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-end md:py-24 lg:px-[5vw]">
    <div><p className="mb-5 text-[9px] font-bold uppercase tracking-[.2em] text-acid">The latest · {formatDate(story.date)}</p><h2 className="font-display text-5xl font-bold leading-[.85] tracking-[-.08em] sm:text-7xl">THE RIFE<br/><em className="not-italic text-acid">REPORT.</em></h2></div>
    <div className="border-l border-paper/20 pl-6 md:pl-9"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-acid">{story.category}</p><h3 className="mt-3 font-display text-2xl font-semibold leading-tight">{story.title}</h3><p className="mt-3 text-sm leading-7 text-paper/60">{story.excerpt}</p><Link href={"/journal/"+story.slug+"/"} className="mt-6 inline-block border-b border-acid pb-2 text-[9px] font-bold uppercase tracking-[.14em] text-acid">Read the story ↗</Link></div>
   </div>
  </section>
  <section className="mx-auto grid max-w-[1600px] gap-7 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1fr_auto] md:items-center lg:px-[5vw]">
   <div><p className="mb-4 text-[9px] font-bold uppercase tracking-[.2em]">The person behind the mic</p><h2 className="font-display text-5xl font-bold leading-[.86] tracking-[-.08em]">BUILT FOR<br/><em className="not-italic text-muted">THE ROOM.</em></h2></div>
   <p className="max-w-md text-sm leading-7 text-ink/60">Stand-up comedian, actor and author. Explore the background, projects and public channels behind the live show.</p>
   <Link href="/about/" className="inline-flex items-center gap-10 bg-acid px-5 py-4 text-[9px] font-bold uppercase tracking-[.12em]">Explore the profile ↗</Link>
  </section>
 </>;
}
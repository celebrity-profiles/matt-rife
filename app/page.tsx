import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { articles,products,getNextEvent,formatDate,featuredVideo } from "@/lib/content";

export default function HomePage() {
  const nextEvent=getNextEvent();
  const latestStory=articles[0];
  return <>
    <section className="hero section-wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line"/> THE STAY GOLDEN WORLD TOUR · 2026—27</p>
        <h1>GOOD TIMES.<br/><em>BAD</em> INFLUENCE.</h1>
        <p className="hero-intro">Stand-up, crowd work and a live show that never runs exactly the same way twice. Pick a date, catch the latest clips and explore the collection.</p>
        <div className="hero-actions"><Link className="button button-dark" href="/shows/">Find a show <span>↗</span></Link><Link className="text-link" href="/watch/">Get a taste <span>↗</span></Link></div>
        <div className="hero-foot"><span>STAND-UP · CROWD WORK · NO FILTER</span><span className="hero-index">01 / 04</span></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo-frame"><Image src="/media/tour-portrait.jpg" alt="Matt Rife in a blue jacket, photographed for tour promotion" fill priority sizes="(max-width: 900px) 90vw, 45vw"/></div>
        <div className="hero-stamp" aria-label="Stay Golden"><span>STAY</span><strong>GOLDEN</strong><small>WORLD TOUR</small></div>
        <div className="hero-caption"><span>ON STAGE, IN YOUR CITY</span><span>2026 — 2027</span></div>
      </div>
      <div className="hero-marquee" aria-hidden="true"><div>STAY GOLDEN <b>✳</b> STAY GOLDEN <b>✳</b> STAY GOLDEN</div></div>
    </section>
    <section className="next-show-band" aria-label="Next listed show">
      <div className="next-show-label"><span className="live-dot"/> NEXT UP</div>
      <div className="next-show-main"><strong>{nextEvent.dateLabel} · {nextEvent.date.slice(0,4)}</strong><span>{nextEvent.venue} · {nextEvent.city}</span><small>{nextEvent.tour}</small></div>
      <Link href="/shows/">All dates <span>↗</span></Link>
    </section>
    <section className="home-discover section-wrap">
      <SectionHeading eyebrow="EXPLORE THE SITE" title="PICK YOUR" accent="FRONT ROW." aside="A dedicated home for the live show, the latest videos, selected photography and the Stay Golden collection. Each space has its own page."/>
      <div className="home-feature-grid">
        <Link className="home-feature-card" href="/shows/"><Image src="/media/tour-poster.jpg" alt="Stay Golden World Tour poster" fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="home-feature-overlay"/><span className="home-feature-kicker">01 / THE ROAD AHEAD</span><strong>Find your<br/>next show.</strong><span className="home-feature-link">Explore tour dates ↗</span></Link>
        <Link className="home-feature-card" href="/watch/"><Image src={featuredVideo.thumbnail} alt="" fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="home-feature-overlay"/><span className="home-feature-kicker">02 / FRONT ROW FEELING</span><strong>Watch the<br/>latest clips.</strong><span className="home-feature-link">Go to the watch room ↗</span></Link>
        <Link className="home-feature-card" href="/media/"><Image src="/media/live-portrait.jpg" alt="Matt Rife live portrait" fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="home-feature-overlay"/><span className="home-feature-kicker">03 / THE MEDIA ROOM</span><strong>In the<br/>frame.</strong><span className="home-feature-link">Open the gallery ↗</span></Link>
        <Link className="home-feature-card" href="/journal/"><Image src="/media/homecoming-banner.jpg" alt="Homecoming at Ohio Stadium tour artwork" fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="home-feature-overlay"/><span className="home-feature-kicker">04 / THE LATEST</span><strong>Stay in<br/>the loop.</strong><span className="home-feature-link">Read the journal ↗</span></Link>
      </div>
    </section>
    <section className="home-shop-section section-wrap">
      <div className="section-heading shop-heading"><div><p className="eyebrow">THE OFFICIAL COLLECTION</p><h2>TAKE THE<br/><em>GOOD STUFF.</em></h2></div><div className="shop-heading-actions"><Link className="text-link" href="/shop/">Explore the collection <span>↗</span></Link><a className="shop-bag-link" href="https://shop.mattrifeofficial.com/cart" target="_blank" rel="noopener noreferrer">Open your bag ↗</a></div></div>
      <div className="product-grid home-product-grid">
        {products.slice(0,3).map(product=><article className="product-card" key={product.url}><a className="product-image" href={product.url} target="_blank" rel="noopener noreferrer"><Image src={product.image} alt={product.name} width={900} height={900}/>{product.tag?<span className="product-label">{product.tag}</span>:null}</a><div className="product-info"><div><h3>{product.name}</h3><strong>{product.price}</strong></div><a className="product-link" href={product.url} target="_blank" rel="noopener noreferrer">View in store <span>↗</span></a></div></article>)}
      </div>
      <p className="fine-print">Merchandise links open the official store, where sizing, inventory, shipping and checkout are managed.</p>
    </section>
    <section className="home-journal-band"><div className="home-journal-inner"><div><p className="eyebrow eyebrow-light">THE RIFE REPORT</p><h2>THE LATEST.<br/><em>STRAIGHT UP.</em></h2></div><div className="home-journal-story"><span>{latestStory.category} · {formatDate(latestStory.date)}</span><h3>{latestStory.title}</h3><p>{latestStory.excerpt}</p><Link href={"/journal/"+latestStory.slug+"/"}>Read the story <span>↗</span></Link></div></div></section>
    <section className="home-about-strip section-wrap"><div><p className="eyebrow">THE PERSON BEHIND THE MIC</p><h2>BUILT FOR<br/><em>THE ROOM.</em></h2></div><p>Stand-up comedian, actor and author. Explore the background, projects and official channels behind the live show.</p><Link className="button button-dark" href="/about/">Explore the profile <span>↗</span></Link></section>
  </>;
}
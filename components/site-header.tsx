import Link from "next/link";

const primaryLinks = [["Shows","/shows/"],["Watch","/watch/"],["Media","/media/"],["Journal","/journal/"],["Shop","/shop/"]];
const extraLinks = [["About","/about/"],["Club Rife","/club-rife/"],["Passes","/passes/"],["Membership","/membership/"],["FAQ","/faq/"]];
const allLinks = [...primaryLinks,...extraLinks];

export function SiteHeader() {
  return <>
    <div className="topline">
      <span className="topline-dot" /><span>THE STAY GOLDEN WORLD TOUR · 2026—27</span>
      <span className="topline-sep">/</span><Link href="/shows/">Explore dates <span aria-hidden="true">↗</span></Link>
      <span className="topline-right">GOOD TIMES. BAD INFLUENCE.</span>
    </div>
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Matt Rife Stay Golden home">MATT<span>RIFE</span><i>®</i></Link>
      <nav className="main-nav" aria-label="Main navigation">
        {primaryLinks.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}
        <details className="nav-more"><summary>More <span aria-hidden="true">⌄</span></summary>
          <div className="nav-more-panel">{extraLinks.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div>
        </details>
      </nav>
      <div className="header-actions">
        <a className="header-bag" href="https://shop.mattrifeofficial.com/cart" target="_blank" rel="noopener noreferrer">Bag <span aria-hidden="true">↗</span></a>
        <Link className="header-cta" href="/shows/">Get tickets <span aria-hidden="true">↗</span></Link>
      </div>
      <details className="mobile-nav-menu" id="mobileNavMenu">
        <summary className="mobile-nav-trigger" aria-label="Open navigation menu"><span/><span/><span/></summary>
        <nav className="mobile-nav-panel" aria-label="Mobile navigation">{allLinks.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
      </details>
    </header>
  </>;
}
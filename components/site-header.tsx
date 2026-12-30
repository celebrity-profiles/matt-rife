import Link from "next/link";

const main=[["Shows","/shows/"],["Watch","/watch/"],["Media","/media/"],["Journal","/journal/"],["Shop","/shop/"]];
const more=[["About","/about/"],["Club Rife","/club-rife/"],["Passes","/passes/"],["Membership","/membership/"],["FAQ","/faq/"]];

export function SiteHeader() {
  return <>
    <div className="flex min-h-8 items-center gap-3 bg-ink px-5 text-[9px] font-bold uppercase tracking-[.16em] text-paper sm:px-8 lg:px-[5vw]">
      <span className="h-1.5 w-1.5 rounded-full bg-acid"/><span>Stay Golden World Tour · 2026—27</span>
      <span className="hidden text-paper/30 sm:inline">/</span><Link className="hidden text-acid sm:inline" href="/shows/">Explore dates ↗</Link>
      <span className="ml-auto hidden text-acid md:block">Good times. Bad influence.</span>
    </div>
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-[5vw]">
        <Link href="/" aria-label="Matt Rife home" className="font-display text-[25px] font-bold tracking-[-.1em]">MATT<span className="font-normal">RIFE</span><sup className="ml-1 text-[9px] tracking-normal">®</sup></Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {main.map(([label,href])=><Link key={href} href={href} className="group relative py-3 text-[10px] font-bold uppercase tracking-[.12em]">{label}<span className="absolute bottom-1 left-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full"/></Link>)}
          <details className="relative">
            <summary className="cursor-pointer list-none py-3 text-[10px] font-bold uppercase tracking-[.12em]">More⌄</summary>
            <div className="absolute right-0 top-11 flex min-w-48 flex-col border border-ink/10 bg-paper p-2 shadow-2xl">
              {more.map(([label,href])=><Link key={href} href={href} className="border-b border-ink/10 px-3 py-3 text-[10px] font-bold uppercase tracking-[.12em] last:border-0 hover:bg-cream">{label}</Link>)}
            </div>
          </details>
        </nav>
        <div className="hidden items-center gap-5 sm:flex">
          <a href="https://shop.mattrifeofficial.com/cart" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[.12em]">Bag ↗</a>
          <Link href="/shows/" className="bg-acid px-5 py-3 text-[10px] font-bold uppercase tracking-[.12em] transition hover:bg-ink hover:text-acid">Get tickets ↗</Link>
        </div>
        <details className="relative lg:hidden">
          <summary aria-label="Open menu" className="flex h-11 w-11 cursor-pointer list-none flex-col items-center justify-center gap-[5px] border border-ink/15">
            <span className="h-0.5 w-5 bg-ink"/><span className="h-0.5 w-5 bg-ink"/><span className="h-0.5 w-5 bg-ink"/>
          </summary>
          <nav className="absolute right-0 top-[54px] flex max-h-[75vh] w-[min(88vw,340px)] flex-col overflow-y-auto border border-ink/10 bg-paper p-3 shadow-2xl" aria-label="Mobile navigation">
            {[...main,...more].map(([label,href])=><Link key={href} href={href} className="border-b border-ink/10 px-3 py-4 text-xs font-bold uppercase tracking-[.12em] last:border-0">{label}<span className="float-right">↗</span></Link>)}
            <a href="https://shop.mattrifeofficial.com/cart" className="mt-3 bg-ink px-3 py-4 text-xs font-bold uppercase tracking-[.12em] text-paper">Open store bag ↗</a>
          </nav>
        </details>
      </div>
    </header>
  </>;
}
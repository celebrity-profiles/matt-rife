import Link from "next/link";

export function SiteFooter() {
  return <footer className="bg-ink text-paper">
    <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-16 sm:px-8 lg:px-[5vw] lg:pt-20">
      <div className="grid gap-12 border-b border-paper/15 pb-12 md:grid-cols-[1fr_auto] md:items-end">
        <div><Link href="/" className="font-display text-5xl font-bold tracking-[-.1em]">MATT<span className="font-normal">RIFE</span><sup className="ml-1 text-xs">®</sup></Link><p className="mt-4 text-[10px] font-bold uppercase tracking-[.2em] text-paper/50">Stay golden. Keep it moving.</p></div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-[10px] font-bold uppercase tracking-[.13em] sm:grid-cols-4">
          <a href="https://www.instagram.com/mattrife/" target="_blank" rel="noopener noreferrer" className="hover:text-acid">Instagram ↗</a>
          <a href="https://www.youtube.com/@MattRifeComedy" target="_blank" rel="noopener noreferrer" className="hover:text-acid">YouTube ↗</a>
          <a href="https://www.tiktok.com/@matt_rife" target="_blank" rel="noopener noreferrer" className="hover:text-acid">TikTok ↗</a>
          <a href="https://shop.mattrifeofficial.com/" target="_blank" rel="noopener noreferrer" className="hover:text-acid">Official store ↗</a>
        </div>
      </div>
      <div className="flex flex-col gap-3 pt-7 text-[9px] font-medium uppercase tracking-[.12em] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} · Matt Rife — Stay Golden</span>
        <span>Independent fan experience</span><Link href="/faq/" className="text-paper hover:text-acid">Help & details ↗</Link>
      </div>
    </div>
  </footer>;
}
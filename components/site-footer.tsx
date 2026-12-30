import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top">
      <div><Link className="wordmark wordmark-footer" href="/">MATT<span>RIFE</span><i>®</i></Link><p>STAY GOLDEN. KEEP IT MOVING.</p></div>
      <div className="footer-social">
        <a href="https://www.instagram.com/mattrife/" target="_blank" rel="noopener noreferrer">Instagram <span>↗</span></a>
        <a href="https://www.youtube.com/@MattRifeComedy" target="_blank" rel="noopener noreferrer">YouTube <span>↗</span></a>
        <a href="https://www.tiktok.com/@matt_rife" target="_blank" rel="noopener noreferrer">TikTok <span>↗</span></a>
        <a href="https://shop.mattrifeofficial.com/" target="_blank" rel="noopener noreferrer">Official store <span>↗</span></a>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} · MATT RIFE — STAY GOLDEN</span>
      <span>INDEPENDENT FAN EXPERIENCE · EXTERNAL LINKS LEAD TO THEIR RESPECTIVE PROVIDERS</span>
      <Link href="/faq/">Help & details</Link>
    </div>
  </footer>;
}
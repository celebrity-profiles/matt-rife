import type { Metadata } from "next";

export const metadata:Metadata={title:"Management Control Room",robots:{index:false,follow:false}};
const cards=[
 ["01 / SHOWS","Tour dates & event details","Review the event feed and direct ticket URLs.","https://github.com/celebrity-profiles/matt-rife/edit/main/content/events.json","Edit events on GitHub"],
 ["02 / JOURNAL","News & editorial","Manage sourced story entries and archive slugs.","https://github.com/celebrity-profiles/matt-rife/edit/main/content/articles.json","Edit journal content"],
 ["03 / STORE","Products & collections","Update featured official-store products and image paths.","https://github.com/celebrity-profiles/matt-rife/edit/main/content/products.json","Edit products"],
 ["04 / MEDIA","Photos & video wall","Curate credited photo sources, YouTube IDs and thumbnails.","https://github.com/celebrity-profiles/matt-rife/edit/main/content/media.json","Edit media"],
 ["05 / AUTOMATION","Content refresh","Run the scheduled refresh and inspect recent build results.","https://github.com/celebrity-profiles/matt-rife/actions/workflows/content-refresh.yml","Open GitHub Actions"],
 ["06 / COMMERCE","Orders & subscriptions","Orders, shipping and inventory remain inside Shopify.","https://shop.mattrifeofficial.com/admin","Open Shopify admin"],
 ["07 / TICKETING","Tickets & VIP experiences","Ticket inventory and event packages are managed per event.","https://business.ticketmaster.com/","Open ticketing platform"]
];

export default function AdminPage() {
 return <div className="admin-shell">
  <div className="admin-top"><span className="admin-brand">MATT<span>RIFE</span></span><span className="admin-kicker">MANAGEMENT CONTROL ROOM / 02</span></div>
  <div className="admin-hero"><div><div className="admin-kicker">CONTENT OPERATIONS</div><h1>THE<br/>CONTROL ROOM.</h1></div><p>This area is intended for management use and must remain behind a Cloudflare Access allow-policy. The dashboard links to the systems that own each data set.</p></div>
  <div className="admin-grid">{cards.map(([kicker,title,copy,url,label])=><article className="admin-card" key={kicker}><small>{kicker}</small><h2>{title}</h2><p>{copy}</p><a className="admin-link" href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></article>)}</div>
  <div className="admin-details">
   <div><h2>Publishing workflow</h2><ol><li>Update the appropriate JSON file or public media asset in GitHub.</li><li>GitHub Actions validates the content, builds the Next.js export and refreshes the deployed asset bundle.</li><li>Use the content refresh workflow for a manual source refresh.</li></ol></div>
   <div className="admin-warning"><h2>Security & commerce</h2><p>Cloudflare Access must protect this route for approved management accounts. This dashboard is not an authentication system. Do not put payment credentials in source files. Paid membership features require approved terms, a payment provider and server-side webhook handling.</p></div>
  </div>
  <div className="admin-footer"><span>INTERNAL MANAGEMENT AREA</span><a href="/">← Back to website</a><span>CONTENT IS VERSION-CONTROLLED IN GITHUB</span></div>
 </div>;
}
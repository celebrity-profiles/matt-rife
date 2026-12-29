const FALLBACK_EVENTS = [
  {date:"2026-12-30",dateLabel:"DEC 30",day:"WEDNESDAY",time:"8:00 PM",venue:"Smoothie King Center",city:"New Orleans, LA",tour:"Stay Golden World Tour",url:"https://www.ticketmaster.com/matt-rife-stay-golden-world-tour-new-orleans-louisiana-12-30-2026/event/1B006541C86E8852",status:"Tickets",cta:"Find tickets"},
  {date:"2027-01-07",dateLabel:"JAN 07",day:"THURSDAY",time:"8:00 PM",venue:"United Center",city:"Chicago, IL",tour:"Stay Golden World Tour · Rescheduled date",url:"https://www.ticketmaster.com/matt-rife-stay-golden-world-tour-chicago-illinois-01-07-2027/event/0400635DF7789B18",status:"Tickets",cta:"Find tickets"},
  {date:"2027-01-08",dateLabel:"JAN 08",day:"FRIDAY",time:"8:00 PM",venue:"Food City Center",city:"Knoxville, TN",tour:"Stay Golden World Tour",url:"https://www.ticketmaster.com/matt-rife-stay-golden-world-tour-knoxville-tennessee-01-08-2027/event/1B00654188C19973",status:"Tickets",cta:"Find tickets"},
  {date:"2027-01-09",dateLabel:"JAN 09",day:"SATURDAY",time:"8:00 PM",venue:"FedExForum",city:"Memphis, TN",tour:"Stay Golden World Tour",url:"https://www.ticketmaster.com/matt-rife-stay-golden-world-tour-memphis-tennessee-01-09-2027/event/1B006541A3D7EE16",status:"Tickets",cta:"Find tickets"},
  {date:"2027-01-10",dateLabel:"JAN 10",day:"SUNDAY",time:"7:00 PM",venue:"Propst Arena at Von Braun Center",city:"Huntsville, AL",tour:"Stay Golden World Tour",url:"https://www.ticketmaster.com/matt-rife-stay-golden-world-tour-huntsville-alabama-01-10-2027/event/2000653ED0E350FD",status:"Tickets",cta:"Find tickets"},
  {date:"2027-02-10",dateLabel:"FEB 10–14",day:"WEDNESDAY–SUNDAY",time:"5 days",venue:"Suite Rife on Deck Cruise",city:"Departing Miami, FL",tour:"Comedy cruise experience",url:"https://www.suiterifeondeck.com/",status:"Experience",cta:"Explore cruise"},
  {date:"2027-07-17",dateLabel:"JUL 17",day:"SATURDAY",time:"7:00 PM",venue:"Ohio Stadium",city:"Columbus, OH",tour:"MATT RIFE: HOMECOMING with very special guests",url:"https://www.ticketmaster.com/matt-rife-homecoming-with-very-special-guests-columbus-07-17-2027/event/05006572F58BE1A3",status:"Tickets + VIP",cta:"Tickets & VIP"}
];
const FALLBACK_PRODUCTS = [
  {name:"Matt Rife '26 World Tour Exclusive T-Shirt",price:"$45.00",category:"apparel",url:"https://shop.mattrifeofficial.com/products/matt-rife-26-world-tour-exclusive-t-shirt",image:"https://shop.mattrifeofficial.com/cdn/shop/files/a80cc9454104ffd69573868d326146a0.png?v=1773167734&width=1066",tag:"Tour exclusive",availability:"Available",art:"STAY GOLDEN"},
  {name:"Stay Golden 2026 World Tour Camo Crew",price:"$80.00",category:"apparel",url:"https://shop.mattrifeofficial.com/products/matt-rife-stay-golden-2026-world-tour-camo-crew",image:"https://shop.mattrifeofficial.com/cdn/shop/files/ebb816855e5fee1c6b9acc862a1fe8b1.png?v=1773273942&width=1066",tag:"Stay Golden",availability:"View sizes",art:"SG / 26"},
  {name:"Club Rife Tee · Black",price:"$36.00",category:"club",url:"https://shop.mattrifeofficial.com/products/club-rife-tee-black",image:"https://shop.mattrifeofficial.com/cdn/shop/files/HOODIE-GRN-FRONT-2_0002_TEE-BLKFRONTcopy_a5e3ce90-34ea-487c-91cf-cc8b991af0e9.webp?v=1748903918&width=1066",tag:"Club Rife",availability:"Check stock",art:"CLUB RIFE"},
  {name:"Club Rife Oval Hat",price:"$28.00",category:"accessories",url:"https://shop.mattrifeofficial.com/products/club-rife-oval-hat",image:"https://shop.mattrifeofficial.com/cdn/shop/files/Hat-Oval-Black_a8e1fcf6-252d-48d6-b98c-788818c93a18.webp?v=1748903970&width=1066",tag:"Club Rife",availability:"Check stock",art:"RIFE"},
  {name:"Rife Greek Grey Crewneck",price:"$75.00",category:"apparel",url:"https://shop.mattrifeofficial.com/products/rife-greek-grey-crewneck",tag:"Official merch",availability:"View product",art:"RIFE / GREEK"},
  {name:"Stay Golden Cowboy Tote",price:"$25.00",category:"accessories",url:"https://shop.mattrifeofficial.com/products/stay-golden-cowboy-tote",tag:"Tour accessory",availability:"View product",art:"STAY GOLDEN"}
];
const FALLBACK_ARTICLES = [
  {date:"2026-12-29",category:"TOUR NOTES",title:"New Orleans is next on the Stay Golden run",excerpt:"The next listed tour stop is Smoothie King Center on December 30. Check the event page for current ticket availability, local venue information and age guidance.",source:"Official tour calendar · Ticketmaster",url:"https://www.ticketmaster.com/matt-rife-stay-golden-world-tour-new-orleans-louisiana-12-30-2026/event/1B006541C86E8852",slug:"new-orleans-stay-golden-december-2026"},
  {date:"2026-12-29",category:"HOMETOWN SHOW",title:"A stadium homecoming in Columbus",excerpt:"Matt Rife: Homecoming with very special guests is scheduled for Ohio Stadium on July 17, 2027. Ticketmaster currently lists general admission, VIP packages and VIP travel options; availability and terms may change.",source:"Ticketmaster · Ohio State",url:"https://www.ticketmaster.com/matt-rife-homecoming-with-very-special-guests-columbus-07-17-2027/event/05006572F58BE1A3",slug:"matt-rife-homecoming-ohio-stadium-2027"},
  {date:"2026-12-29",category:"THE COLLECTION",title:"The Stay Golden collection is in the shop",excerpt:"The official store lists the '26 World Tour Exclusive T-Shirt, the Stay Golden 2026 Camo Crew and more merchandise. Check the product page for live sizing, stock and shipping details.",source:"Official Matt Rife store",url:"https://shop.mattrifeofficial.com/",slug:"stay-golden-official-collection"}
];

const fmtDate = value => new Date(value + "T12:00:00").toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"}).toUpperCase();
function localDay(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;}
function safeExternal(url){try{const u=new URL(url,location.origin);return u.protocol==="https:"?u.href:"#";}catch{return "#";}}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));}
function slugify(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,72)||"story";}

function renderEvents(events){
  const root=document.getElementById("eventsList");
  if(!root)return;
  const upcoming=(events||[]).filter(e=>e.date>=localDay()).sort((a,b)=>a.date.localeCompare(b.date));
  const count=document.getElementById("showCount");
  if(count)count.textContent=upcoming.length+" UPCOMING DATES";
  if(!upcoming.length){root.innerHTML='<p class="loading-line">New dates are announced soon. Check the official tour calendar for the latest.</p>';return;}
  root.innerHTML=upcoming.map(e=>'<article class="event-row"><div class="event-date"><strong>'+escapeHTML(e.dateLabel||fmtDate(e.date).replace(", 20"," / "))+'</strong><span>'+escapeHTML(e.day||"")+'</span></div><div class="event-name"><strong>'+escapeHTML(e.venue)+'</strong><span>'+escapeHTML(e.city)+'</span><span class="event-tag">'+escapeHTML(e.tour||"Stay Golden World Tour")+'</span></div><div class="event-place">'+escapeHTML(e.time||e.status||"Tickets")+'</div><a class="event-ticket" href="'+safeExternal(e.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(e.cta||"Tickets")+' <span aria-hidden="true">↗</span></a></article>').join("");
  const first=upcoming[0];
  const date=document.getElementById("nextShowDate"),venue=document.getElementById("nextShowVenue"),link=document.getElementById("nextShowLink");
  if(date)date.textContent=first.dateLabel||fmtDate(first.date);
  if(venue)venue.textContent=first.venue+" · "+first.city;
  if(link)link.href=safeExternal(first.url);
}

function renderProducts(products,filter="all",query=""){
  const root=document.getElementById("productGrid");
  if(!root)return;
  const needle=query.trim().toLowerCase();
  const visible=(products||[]).filter(p=>(filter==="all"||p.category===filter)&&(!needle||(p.name+" "+p.tag+" "+p.category).toLowerCase().includes(needle)));
  if(!visible.length){root.innerHTML='<p class="loading-line shop-empty">No pieces match that search. Try another word or browse the full official store.</p>';return;}
  root.innerHTML=visible.slice(0,8).map(p=>{
    const visual=p.image?'<img src="'+safeExternal(p.image)+'" alt="'+escapeHTML(p.name)+'" loading="lazy" decoding="async">':'<div class="product-art">'+escapeHTML(p.art||"MATT RIFE").replace(/\n/g,"<br>")+'</div>';
    return '<article class="product-card"><a href="'+safeExternal(p.url)+'" target="_blank" rel="noopener noreferrer" aria-label="View '+escapeHTML(p.name)+' on the official store"><div class="product-image">'+visual+'<span class="product-label">'+escapeHTML(p.tag||"Official")+'</span></div></a><div class="product-info"><h3>'+escapeHTML(p.name)+'</h3><strong>'+escapeHTML(p.price||"View item")+'</strong></div><div class="product-bottom"><span class="product-availability">'+escapeHTML(p.availability||"Official store")+'</span><a class="product-link" href="'+safeExternal(p.url)+'" target="_blank" rel="noopener noreferrer">Choose options ↗</a></div></article>';
  }).join("");
}

function renderArticles(items){
  const root=document.getElementById("journalGrid");
  if(!root)return;
  const sorted=(items||[]).slice().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  root.innerHTML=sorted.slice(0,6).map(item=>{
    const slug=item.slug||slugify(item.title);
    return '<article class="journal-card"><div class="journal-meta"><span>'+escapeHTML(item.category||"LATEST")+'</span><span>'+escapeHTML(fmtDate(item.date||localDay()))+'</span></div><h3>'+escapeHTML(item.title)+'</h3><p>'+escapeHTML(item.excerpt||"")+'</p><a href="/journal/'+escapeHTML(slug)+'/">Read the update <span>↗</span></a><span class="journal-source">SOURCE · '+escapeHTML(item.source||"Original publisher")+'</span></article>';
  }).join("");
}

async function loadJson(path,fallback){
  try{const response=await fetch(path,{cache:"no-store"});if(!response.ok)throw new Error("HTTP "+response.status);const data=await response.json();return Array.isArray(data)?data:fallback;}
  catch{return fallback;}
}

async function init(){
  const [events,products,articles]=await Promise.all([
    loadJson("/content/events.json",FALLBACK_EVENTS),
    loadJson("/content/products.json",FALLBACK_PRODUCTS),
    loadJson("/content/articles.json",FALLBACK_ARTICLES)
  ]);
  renderEvents(events);
  renderProducts(products);
  renderArticles(articles);
  const search=document.getElementById("shopSearch");
  let activeFilter="all";
  document.querySelectorAll(".filter-chip").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll(".filter-chip").forEach(x=>x.classList.remove("active"));
    button.classList.add("active");
    activeFilter=button.dataset.filter;
    renderProducts(products,activeFilter,search?.value||"");
  }));
  search?.addEventListener("input",()=>renderProducts(products,activeFilter,search.value));
}

const toggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");}));
const year=document.getElementById("year");if(year)year.textContent=String(new Date().getFullYear());
init();

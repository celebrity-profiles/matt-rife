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

const FALLBACK_MEDIA = {
  "photos": [
    {
      "title": "Stay Golden — tour campaign",
      "image": "https://mattrifeofficial.com/wp-content/uploads/2026/09/Website-Header-Horizontal-e1793690606461.jpg",
      "alt": "Stay Golden World Tour campaign artwork from Matt Rife's official website",
      "source": "OFFICIAL TOUR WEBSITE",
      "sourceUrl": "https://mattrifeofficial.com/",
      "shape": "wide"
    },
    {
      "title": "Homecoming at Ohio Stadium",
      "image": "https://mattrifeofficial.com/wp-content/uploads/2026/11/Static_Outdoor-Columbus_1400x400_MattRife_2027_Regional_Venue_Date.jpg",
      "alt": "Matt Rife Homecoming promotional banner for Ohio Stadium in Columbus",
      "source": "OFFICIAL TOUR WEBSITE",
      "sourceUrl": "https://mattrifeofficial.com/",
      "shape": "wide"
    },
    {
      "title": "Stay Golden World Tour portrait",
      "image": "https://s1.ticketm.net/dam/a/238/b3bb5076-6b92-45d8-b5a5-e5e700a50238_TABLET_LANDSCAPE_LARGE_16_9.jpg",
      "alt": "Matt Rife seated in a light blue jacket for Stay Golden World Tour promotion",
      "source": "LIVE NATION",
      "sourceUrl": "https://www.livenation.com/event/G5viZ_aMr2C-X/matt-rife-stay-golden-world-tour",
      "shape": "portrait"
    },
    {
      "title": "Live on stage",
      "image": "https://media.glamour.com/photos/655ce1f8d03d2a98d7850ff3/master/w_2560%2Cc_limit/MRSS_Unit_00640R.jpg",
      "alt": "Matt Rife performing stand-up with a microphone",
      "source": "GLAMOUR",
      "sourceUrl": "https://www.glamour.com/story/matt-rife-tried-to-impress-the-guys-with-his-misogyny-it-backfired",
      "shape": "portrait"
    },
    {
      "title": "Under the stage lights",
      "image": "https://cdn.i-scmp.com/sites/default/files/styles/768x768/public/d8/images/canvas/2023/11/28/1c02eed8-985c-4ccf-ac78-fb315e9c5f32_0fecb37c.jpg?itok=wofM_14a&v=1701156044",
      "alt": "Matt Rife in a blue suit performing on stage",
      "source": "SOUTH CHINA MORNING POST",
      "sourceUrl": "https://www.scmp.com/lifestyle/entertainment/article/3243076/his-comedy-went-viral-tiktok-he-did-netflix-special-and-then-broke-ticketmaster-matt-rife-his-sold",
      "shape": "portrait"
    }
  ],
  "videos": [
    {
      "id": "n-QllIHjJns",
      "title": "Christmas Compilation",
      "eyebrow": "LATEST UPLOAD",
      "date": "DEC 16, 2026",
      "description": "Holiday crowd work from recent shows, featuring gifts, traditions and audience moments.",
      "url": "https://www.youtube.com/watch?v=n-QllIHjJns"
    },
    {
      "id": "bdye9hNEe8c",
      "title": "To Catch a Pred",
      "eyebrow": "CROWD WORK",
      "date": "DEC 08, 2026",
      "description": "A Buffalo crowd-work moment from the official channel.",
      "url": "https://www.youtube.com/watch?v=bdye9hNEe8c"
    },
    {
      "id": "ksmZA_XZ1G8",
      "title": "Breaking Records",
      "eyebrow": "ON THE ROAD",
      "date": "DEC 01, 2026",
      "description": "A behind-the-scenes road vlog with stops in Milwaukee and Indianapolis.",
      "url": "https://www.youtube.com/watch?v=ksmZA_XZ1G8"
    },
    {
      "id": "cbSccTKPPjM",
      "title": "Great Out Doors",
      "eyebrow": "FESTIVAL MOMENTS",
      "date": "SEP 29, 2026",
      "description": "A collection of crowd-work highlights from the Great Outdoors Comedy Festival.",
      "url": "https://www.youtube.com/watch?v=cbSccTKPPjM"
    }
  ],
  "channel": "https://www.youtube.com/@MattRifeComedy"
};

const fmtDate = value => new Date(value + "T12:00:00").toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"}).toUpperCase();
function localDay(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;}
function safeExternal(url){try{const u=new URL(url,location.origin);return u.protocol==="https:"?u.href:"#";}catch{return "#";}}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));}
function slugify(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,72)||"story";}

function calendarUrl(event){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(event.date||""))return "#";
  const toCalendarDate=value=>String(value||"").replace(/-/g,"");
  const start=toCalendarDate(event.date);
  let end=event.endDate;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(end||"")){
    const next=new Date(event.date+"T00:00:00Z");
    next.setUTCDate(next.getUTCDate()+1);
    end=next.toISOString().slice(0,10);
  }
  const details=[event.tour||"Matt Rife live",event.url?"Tickets and event information: "+event.url:""].filter(Boolean).join("\n");
  const query=new URLSearchParams({
    action:"TEMPLATE",
    text:"Matt Rife — "+(event.venue||"Live show"),
    dates:start+"/"+toCalendarDate(end),
    details,
    location:[event.venue,event.city].filter(Boolean).join(", ")
  });
  return "https://calendar.google.com/calendar/render?"+query.toString();
}

function renderEvents(events,query=""){
  const root=document.getElementById("eventsList");
  if(!root)return;
  const upcoming=(events||[]).filter(e=>e.date>=localDay()).sort((a,b)=>a.date.localeCompare(b.date));
  const needle=query.trim().toLowerCase();
  const visible=upcoming.filter(e=>!needle||[e.venue,e.city,e.tour,e.date,e.dateLabel].join(" ").toLowerCase().includes(needle));
  const count=document.getElementById("showCount");
  if(count)count.textContent=needle?(visible.length+" MATCHING SHOWS"):(upcoming.length+" UPCOMING DATES");
  if(!visible.length){
    root.innerHTML='<p class="loading-line">'+(needle?'No shows match that search. Try another city or venue.':'New dates are announced soon. Check the official tour calendar for the latest.')+'</p>';
  }else{
    root.innerHTML=visible.map(e=>'<article class="event-row"><div class="event-date"><strong>'+escapeHTML(e.dateLabel||fmtDate(e.date).replace(", 20"," / "))+'</strong><span>'+escapeHTML(e.day||"")+'</span></div><div class="event-name"><strong>'+escapeHTML(e.venue)+'</strong><span>'+escapeHTML(e.city)+'</span><span class="event-tag">'+escapeHTML(e.tour||"Stay Golden World Tour")+'</span></div><div class="event-place">'+escapeHTML(e.time||e.status||"Tickets")+'<a class="calendar-link" href="'+calendarUrl(e)+'" target="_blank" rel="noopener noreferrer">＋ Save date</a></div><a class="event-ticket" href="'+safeExternal(e.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(e.cta||"Tickets")+' <span aria-hidden="true">↗</span></a></article>').join("");
  }
  const first=upcoming[0];
  const date=document.getElementById("nextShowDate"),venue=document.getElementById("nextShowVenue"),link=document.getElementById("nextShowLink"),countdown=document.getElementById("nextShowCountdown");
  if(first){
    if(date)date.textContent=first.dateLabel||fmtDate(first.date);
    if(venue)venue.textContent=first.venue+" · "+first.city;
    if(link)link.href=safeExternal(first.url);
    if(countdown){
      const target=new Date(first.date+"T00:00:00Z");
      const today=new Date(localDay()+"T00:00:00Z");
      const days=Math.max(0,Math.ceil((target-today)/86400000));
      countdown.textContent=days===0?"TODAY":days===1?"1 DAY TO GO":days+" DAYS TO GO";
    }
  }else{
    if(date)date.textContent="COMING SOON";
    if(venue)venue.textContent="New dates are announced through the official tour calendar.";
    if(countdown)countdown.textContent="STAY TUNED";
  }
}

function mountVideo(button){
  const videoId=button?.dataset.videoId||"";
  if(!/^[A-Za-z0-9_-]{11}$/.test(videoId))return;
  const title=button.dataset.videoTitle||"Matt Rife video";
  const host=button.closest(".media-video-embed")||button.closest(".watch-image");
  if(!host)return;
  const iframe=document.createElement("iframe");
  iframe.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(videoId)+"?autoplay=1&rel=0";
  iframe.title=title;
  iframe.loading="lazy";
  iframe.referrerPolicy="strict-origin-when-cross-origin";
  iframe.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen=true;
  iframe.className="inline-video-frame";
  host.replaceChildren(iframe);
}

function renderMedia(media){
  const photos=Array.isArray(media?.photos)?media.photos:[];
  const videos=Array.isArray(media?.videos)?media.videos:[];
  const gallery=document.getElementById("galleryGrid");
  const videoGrid=document.getElementById("mediaVideoGrid");
  if(gallery){
    gallery.innerHTML=photos.map((photo,index)=>'<article class="gallery-card gallery-'+escapeHTML(photo.shape||"portrait")+'"><button class="gallery-image-button" type="button" data-photo-index="'+index+'" aria-label="Enlarge '+escapeHTML(photo.title)+'"><img src="'+safeExternal(photo.image)+'" data-fallback="'+escapeHTML(photo.fallback||"")+'" alt="'+escapeHTML(photo.alt||photo.title)+'" loading="lazy" decoding="async"><span class="gallery-expand" aria-hidden="true">↗</span></button><div class="gallery-caption"><strong>'+escapeHTML(photo.title)+'</strong><a href="'+safeExternal(photo.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(photo.source||"SOURCE")+' ↗</a></div></article>').join("");
    gallery.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{
      const fallback=img.dataset.fallback;
      if(fallback&&!img.dataset.fallbackTried){
        img.dataset.fallbackTried="1";
        img.src=safeExternal(fallback);
      }else{
        img.closest(".gallery-card")?.classList.add("media-image-unavailable");
      }
    }));
    gallery.addEventListener("click",event=>{
      const trigger=event.target.closest("[data-photo-index]");
      if(!trigger)return;
      const selected=photos[Number(trigger.dataset.photoIndex)];
      if(!selected)return;
      const dialog=document.getElementById("photoDialog");
      const dialogImage=document.getElementById("photoDialogImage");
      const caption=document.getElementById("photoDialogCaption");
      const source=document.getElementById("photoDialogSource");
      if(!dialog||!dialogImage||!caption||!source)return;
      dialogImage.src=safeExternal(selected.image);
      dialogImage.alt=selected.alt||selected.title||"";
      caption.textContent=(selected.title||"")+" · "+(selected.source||"");
      source.href=safeExternal(selected.sourceUrl);
      if(typeof dialog.showModal==="function")dialog.showModal();else window.open(selected.image,"_blank","noopener");
    });
  }
  if(videoGrid){
    videoGrid.innerHTML=videos.map(video=>{
      const id=/^[A-Za-z0-9_-]{11}$/.test(video.id||"")?video.id:"";
      const embed="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+"?rel=0";
      return '<article class="media-video-card"><div class="media-video-embed"><iframe class="inline-video-frame" src="'+embed+'" title="'+escapeHTML(video.title||"Matt Rife video")+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div class="media-video-meta"><span>'+escapeHTML(video.eyebrow||"VIDEO")+'</span><span>'+escapeHTML(video.date||"")+'</span></div><h4>'+escapeHTML(video.title||"Official video")+'</h4><p>'+escapeHTML(video.description||"")+'</p><a href="'+safeExternal(video.url||"https://www.youtube.com/@MattRifeComedy")+'" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a></article>';
    }).join("");
  }
}
function initMediaControls(){
  const feature=document.getElementById("featureVideo");
  feature?.addEventListener("click",event=>{
    const trigger=event.target.closest("[data-video-id]");
    if(trigger)mountVideo(trigger);
  });
  const dialog=document.getElementById("photoDialog");
  document.getElementById("photoDialogClose")?.addEventListener("click",()=>dialog?.close());
  dialog?.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
}
function renderProducts(products,filter="all",query=""){
  const root=document.getElementById("productGrid");
  if(!root)return;
  const needle=query.trim().toLowerCase();
  const visible=(products||[]).filter(p=>(filter==="all"||p.category===filter)&&(!needle||(p.name+" "+p.tag+" "+p.category).toLowerCase().includes(needle)));
  if(!visible.length){root.innerHTML='<p class="loading-line shop-empty">No pieces match that search. Try another word or browse the full official store.</p>';return;}
  root.innerHTML=visible.slice(0,8).map(p=>{
    const visual=p.image?'<img src="'+safeExternal(p.image)+'" alt="'+escapeHTML(p.name)+'" loading="lazy" decoding="async" data-art="'+escapeHTML(p.art||"MATT RIFE")+'">':'<div class="product-art">'+escapeHTML(p.art||"MATT RIFE").replace(/\\n/g,"<br>")+'</div>';
    return '<article class="product-card"><a href="'+safeExternal(p.url)+'" target="_blank" rel="noopener noreferrer" aria-label="View '+escapeHTML(p.name)+' on the official store"><div class="product-image">'+visual+'<span class="product-label">'+escapeHTML(p.tag||"Official")+'</span></div></a><div class="product-info"><h3>'+escapeHTML(p.name)+'</h3><strong>'+escapeHTML(p.price||"View item")+'</strong></div><div class="product-bottom"><span class="product-availability">'+escapeHTML(p.availability||"Official store")+'</span><a class="product-link" href="'+safeExternal(p.url)+'" target="_blank" rel="noopener noreferrer">Choose options ↗</a></div></article>';
  }).join("");
  root.querySelectorAll(".product-image img").forEach(img=>img.addEventListener("error",()=>{
    const fallback=document.createElement("div");
    fallback.className="product-art";
    fallback.textContent=img.dataset.art||"MATT RIFE";
    img.replaceWith(fallback);
  },{once:true}));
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
  try{const response=await fetch(path,{cache:"no-store"});if(!response.ok)throw new Error("HTTP "+response.status);const data=await response.json();return data&&typeof data==="object"?data:fallback;}
  catch{return fallback;}
}

async function init(){
  const [events,products,articles,media]=await Promise.all([
    loadJson("/content/events.json",FALLBACK_EVENTS),
    loadJson("/content/products.json",FALLBACK_PRODUCTS),
    loadJson("/content/articles.json",FALLBACK_ARTICLES),
    loadJson("/content/media.json",FALLBACK_MEDIA)
  ]);
  renderEvents(events);
  renderProducts(products);
  renderArticles(articles);
  renderMedia(media);
  initMediaControls();

  const search=document.getElementById("shopSearch");
  let activeFilter="all";
  document.querySelectorAll(".filter-chip").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll(".filter-chip").forEach(x=>x.classList.remove("active"));
    button.classList.add("active");
    renderProducts(products,activeFilter=button.dataset.filter,search?.value||"");
  }));
  search?.addEventListener("input",()=>renderProducts(products,activeFilter,search.value));

  const eventSearch=document.getElementById("eventSearch");
  eventSearch?.addEventListener("input",()=>renderEvents(events,eventSearch.value));
}
const toggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");}));
const year=document.getElementById("year");if(year)year.textContent=String(new Date().getFullYear());
init();


/* Lightweight share and page-navigation helpers. */
const shareButton=document.getElementById("shareSite");
shareButton?.addEventListener("click",async()=>{
  const shareData={title:document.title,text:"Explore Matt Rife tour dates, videos and merchandise.",url:location.href};
  try{
    if(navigator.share)await navigator.share(shareData);
    else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);shareButton.textContent="LINK COPIED";}
    else window.prompt("Copy this website link:",location.href);
  }catch(error){if(error?.name!=="AbortError")shareButton.textContent="SHARE UNAVAILABLE";}
});
const backToTop=document.getElementById("backToTop");
const updateBackToTop=()=>backToTop?.classList.toggle("visible",window.scrollY>650);
window.addEventListener("scroll",updateBackToTop,{passive:true});
updateBackToTop();
backToTop?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

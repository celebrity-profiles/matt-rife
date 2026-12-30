"use client";

import Image from "next/image";
import {useEffect,useState} from "react";
import {photos,videos,type MediaPhoto,type MediaVideo} from "@/lib/content";

export function MediaGallery() {
 const [selected,setSelected]=useState<MediaPhoto|null>(null);
 useEffect(()=>{if(!selected)return;const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setSelected(null)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[selected]);
 return <>
  <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
   {photos.map((photo,i)=><button key={photo.image} onClick={()=>setSelected(photo)} className={`group relative min-h-44 overflow-hidden bg-cream text-left ${photo.shape==="wide"?"col-span-2 aspect-[16/9] md:col-span-4":"col-span-1 aspect-[4/5] md:col-span-2"}`}>
    <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 768px) 48vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105"/>
    <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"/>
    <span className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 text-paper"><span><span className="block text-[8px] font-bold uppercase tracking-[.15em] text-acid">{photo.source}</span><strong className="mt-1 block font-display text-sm sm:text-lg">{photo.title}</strong></span><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-acid text-ink">↗</span></span>
   </button>)}
  </div>
  {selected?<div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}>
   <div className="relative w-full max-w-5xl">
    <button onClick={()=>setSelected(null)} aria-label="Close photo" className="absolute -top-11 right-0 text-3xl text-paper">×</button>
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink"><Image src={selected.image} alt={selected.alt} fill sizes="95vw" className="object-contain"/></div>
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-paper"><div><strong className="font-display text-lg">{selected.title}</strong><p className="mt-1 text-[9px] uppercase tracking-[.14em] text-paper/50">{selected.source}</p></div><a href={selected.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[.12em] text-acid">Original source ↗</a></div>
   </div>
  </div>:null}
 </>;
}

export function VideoGrid({items=videos}:{items?:MediaVideo[]}) {
 const [selected,setSelected]=useState<MediaVideo|null>(null);
 useEffect(()=>{if(!selected)return;const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setSelected(null)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[selected]);
 return <>
  <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
   {items.map(video=><article key={video.id} className="group">
    <button onClick={()=>setSelected(video)} className="relative block aspect-video w-full overflow-hidden bg-ink text-left">
     <Image src={video.thumbnail} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"/>
     <span className="absolute inset-0 bg-ink/10"/><span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-acid pl-1 text-xl text-ink">▶</span>
    </button>
    <div className="mt-4 flex items-center justify-between text-[8px] font-bold uppercase tracking-[.16em] text-muted"><span>{video.eyebrow}</span><span>{video.date}</span></div>
    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-.04em]">{video.title}</h3><p className="mt-2 text-xs leading-6 text-ink/60">{video.description}</p>
    <a href={video.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block border-b border-ink/25 pb-1 text-[9px] font-bold uppercase tracking-[.12em]">Watch on YouTube ↗</a>
   </article>)}
  </div>
  {selected?<div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}>
   <div className="relative w-full max-w-5xl"><button onClick={()=>setSelected(null)} aria-label="Close video" className="absolute -top-11 right-0 text-3xl text-paper">×</button>
    <div className="aspect-video bg-black"><iframe className="h-full w-full border-0" src={"https://www.youtube-nocookie.com/embed/"+selected.id+"?autoplay=1&rel=0"} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>
    <p className="pt-4 font-display text-xl text-paper">{selected.title}</p>
   </div>
  </div>:null}
 </>;
}
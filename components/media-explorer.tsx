"use client";

import Image from "next/image";
import { useEffect,useState } from "react";
import { photos,videos,type MediaPhoto,type MediaVideo } from "@/lib/content";

export function MediaGallery() {
  const [selected,setSelected]=useState<MediaPhoto|null>(null);
  useEffect(()=>{
    if(!selected)return;
    const close=(event:KeyboardEvent)=>{if(event.key==="Escape")setSelected(null);};
    window.addEventListener("keydown",close);
    return ()=>window.removeEventListener("keydown",close);
  },[selected]);

  return <>
    <div className="gallery-grid">
      {photos.map(photo=><article className={"gallery-card "+(photo.shape==="wide"?"gallery-wide":"gallery-portrait")} key={photo.image}>
        <button type="button" className="gallery-image-button" onClick={()=>setSelected(photo)} aria-label={"Open photo: "+photo.title}>
          <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 650px) 48vw, (max-width: 900px) 48vw, 30vw"/>
          <span className="gallery-expand" aria-hidden="true">↗</span>
        </button>
        <div className="gallery-caption"><strong>{photo.title}</strong><a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.source} <span aria-hidden="true">↗</span></a></div>
      </article>)}
    </div>
    {selected?<div className="photo-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null);}}>
      <section className="photo-dialog" role="dialog" aria-modal="true" aria-label={selected.title}>
        <button className="photo-dialog-close" type="button" onClick={()=>setSelected(null)} aria-label="Close photo">×</button>
        <figure><Image src={selected.image} alt={selected.alt} width={1600} height={1100} sizes="90vw"/><figcaption>{selected.title} · {selected.source}</figcaption></figure>
        <a href={selected.sourceUrl} target="_blank" rel="noopener noreferrer">Open original source <span aria-hidden="true">↗</span></a>
      </section>
    </div>:null}
  </>;
}

export function VideoGrid({items=videos}:{items?:MediaVideo[]}) {
  const [selected,setSelected]=useState<MediaVideo|null>(null);
  useEffect(()=>{
    if(!selected)return;
    const close=(event:KeyboardEvent)=>{if(event.key==="Escape")setSelected(null);};
    window.addEventListener("keydown",close);
    return ()=>window.removeEventListener("keydown",close);
  },[selected]);

  return <>
    <div className="media-video-grid">
      {items.map(video=><article className="media-video-card" key={video.id}>
        <button className="video-thumb-button" type="button" onClick={()=>setSelected(video)} aria-label={"Play "+video.title}>
          <Image src={video.thumbnail} alt="" width={960} height={540}/>
          <span className="video-play-mark" aria-hidden="true">▶</span>
        </button>
        <div className="video-card-meta"><span>{video.eyebrow}</span><span>{video.date}</span></div>
        <h3>{video.title}</h3><p>{video.description}</p>
        <a href={video.url} target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
      </article>)}
    </div>
    {selected?<div className="photo-modal-backdrop video-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null);}}>
      <section className="video-dialog" role="dialog" aria-modal="true" aria-label={selected.title}>
        <button className="photo-dialog-close" type="button" onClick={()=>setSelected(null)} aria-label="Close video">×</button>
        <div className="video-dialog-frame"><iframe src={"https://www.youtube-nocookie.com/embed/"+selected.id+"?autoplay=1&rel=0"} title={selected.title+" — Matt Rife"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>
        <h3>{selected.title}</h3><p>{selected.description}</p>
      </section>
    </div>:null}
  </>;
}
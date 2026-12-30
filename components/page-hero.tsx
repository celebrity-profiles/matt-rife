import Link from "next/link";

export function PageHero({eyebrow,title,accent,copy,action}:{eyebrow:string;title:string;accent:string;copy:string;action?:{label:string;href:string}}) {
 return <section className="relative overflow-hidden bg-ink text-paper">
  <div className="pointer-events-none absolute -right-20 -top-24 h-[440px] w-[440px] rounded-full border border-paper/10 md:h-[620px] md:w-[620px]"/>
  <div className="pointer-events-none absolute -right-4 top-16 h-[300px] w-[300px] rounded-full border border-paper/10 md:h-[470px] md:w-[470px]"/>
  <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 md:py-24 lg:px-[5vw] lg:py-28">
   <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] text-acid"><span className="h-px w-8 bg-acid"/>{eyebrow}</p>
   <h1 className="max-w-5xl font-display text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[.82] tracking-[-.095em]">{title}<br/><em className="not-italic text-acid">{accent}</em></h1>
   <div className="mt-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <p className="max-w-xl text-sm leading-7 text-paper/65 sm:text-base">{copy}</p>
    {action?<Link href={action.href} className="inline-flex w-max items-center gap-8 border-b border-acid pb-2 text-[10px] font-bold uppercase tracking-[.15em] text-acid transition hover:gap-12">{action.label}<span>↗</span></Link>:null}
   </div>
  </div>
 </section>;
}
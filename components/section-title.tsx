export function SectionTitle({eyebrow,title,accent,copy,dark=false}:{eyebrow:string;title:string;accent?:string;copy?:string;dark?:boolean}) {
  return <div className="mb-10 flex flex-col gap-5 border-b border-ink/15 pb-7 md:mb-14 md:flex-row md:items-end md:justify-between">
    <div>
      <p className={`mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] ${dark?"text-acid":"text-muted"}`}><span className={`h-px w-7 ${dark?"bg-acid":"bg-ink"}`}/>{eyebrow}</p>
      <h2 className={`font-display text-5xl font-bold leading-[.88] tracking-[-.085em] sm:text-6xl lg:text-7xl ${dark?"text-paper":"text-ink"}`}>{title}{accent?<><br/><em className={`not-italic ${dark?"text-acid":"text-muted"}`}>{accent}</em></>:null}</h2>
    </div>
    {copy?<p className={`max-w-sm text-sm leading-7 ${dark?"text-paper/65":"text-ink/60"}`}>{copy}</p>:null}
  </div>;
}
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  aside?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, accent, aside, light = false }: SectionHeadingProps) {
  return (
    <div className={"section-heading" + (light ? " section-heading-light" : "")}>
      <div>
        <p className={"eyebrow" + (light ? " eyebrow-light" : "")}>{eyebrow}</p>
        <h2>{title}{accent ? <><br /><em>{accent}</em></> : null}</h2>
      </div>
      {aside ? <p className="section-aside">{aside}</p> : null}
    </div>
  );
}
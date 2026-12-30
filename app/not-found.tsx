import Link from "next/link";

export default function NotFound() {
 return <section className="not-found section-wrap">
  <p className="eyebrow"><span className="eyebrow-line"/> WRONG TURN</p>
  <h1>THIS PAGE<br/><em>ISN'T HERE.</em></h1>
  <p>The page may have moved or the link may be out of date. Head back to the main experience and keep going.</p>
  <Link className="button button-dark" href="/">Back to the home page <span>↗</span></Link>
 </section>;
}
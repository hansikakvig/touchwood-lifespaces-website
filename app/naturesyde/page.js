import { CTA, Gallery, PageHero, SectionHead, Stat } from "@/components/ui";
import { naturesyde } from "@/data/site";

export const metadata = { title: "Naturesyde · NA plots near Nashik" };

export default function Naturesyde() {
  return (
    <>
      <PageHero eyebrow={naturesyde.sub} title={<>Naturesyde, <em>20 acres</em> of open sky</>} text={naturesyde.intro} image="/images/photos/naturesyde/1.jpg" crumbs={[["Naturesyde"]]} />
      <section className="section">
        <div className="container">
          <div className="stats" style={{ marginTop: 0 }}>{naturesyde.specs.map((s, i) => <Stat key={s.label} {...s} delay={i * 90} />)}</div>
        </div>
      </section>
      <section className="section white">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow="Specifications" title={<>Ready land, <em>ready water</em></>} />
            <ul className="checks" style={{ gridTemplateColumns: "1fr" }} data-reveal>
              {naturesyde.amenities.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Nearby" title="Raigadnagar, near Vilholi" />
            <ul className="list" data-reveal>{naturesyde.nearby.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Gallery" title="The land today" />
          <Gallery slug="naturesyde" name="Naturesyde" />
        </div>
      </section>
      <section className="section dark">
        <div className="container">
          <SectionHead light eyebrow="Ideal for" title="Who Naturesyde is for" />
          <div className="nest nest-3" data-reveal>
            {naturesyde.idealFor.map((i, n) => (
              <div key={i}><span style={{ fontSize: "2.4rem", color: "var(--olive)" }}>0{n + 1}</span><p>{i}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CTA title="See Naturesyde in person" image="/images/photos/naturesyde/2.jpg" />
    </>
  );
}

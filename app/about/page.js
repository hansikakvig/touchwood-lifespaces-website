import { CTA, PageHero, SectionHead, Stat } from "@/components/ui";
import { company, whyUs, nest, stats } from "@/data/site";

export const metadata = { title: "About us" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>Peaceful living with <em>healthy returns</em></>} text={company.intro} image="/images/photos/naturesyde/4.jpg" crumbs={[["About"]]} />
      <section className="section">
        <div className="container grid-2">
          <div className="img-reveal" data-reveal style={{ aspectRatio: "4/5" }}>
            <img src="/images/photos/naturesyde/3.jpg" alt="Naturesyde land with mountain views, Nashik" />
          </div>
          <div>
            <SectionHead eyebrow="Vision" title={company.vision} />
            <div data-reveal>
              <p className="eyebrow" style={{ marginTop: "1rem" }}>Mission</p>
              <p className="statement" style={{ fontSize: "1.9rem" }}>{company.mission}</p>
              <p className="muted" style={{ marginTop: "1.5rem" }}>Built with India's best architects, landscape designers, PMC consultants and hospitality designers.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section dark" style={{ padding: "4.5rem 0" }}>
        <div className="container values" data-reveal>
          {company.values.map((v) => <span key={v}>{v}</span>)}
        </div>
      </section>
      <section className="section white" id="why-us">
        <div className="container">
          <SectionHead eyebrow="Why us" title={<>Eight reasons families <em>choose</em> Touchwood</>} />
          <div className="honey">
            {whyUs.map((w, i) => (
              <div className="hex hcell" key={w.title} data-reveal="zoom" style={{ "--rd": `${(i % 4) * 80}ms` }}>
                <div><span className="num">{String(i + 1).padStart(2, "0")}</span><h3>{w.title}</h3><p>{w.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="container">
          <SectionHead center light eyebrow="Recognition" title={<>The <em>NEST</em> standard</>} text="Projects that meet our standard for nature-integrated living." />
          <div className="nest-hex" data-reveal="zoom">{nest.map((n) => <div key={n.letter} className="hex"><span>{n.letter}</span><p>{n.word}</p></div>)}</div>
          <div className="stats">{stats.map((s, i) => <Stat key={s.label} {...s} delay={(i % 4) * 90} />)}</div>
        </div>
      </section>
      <CTA />
    </>
  );
}

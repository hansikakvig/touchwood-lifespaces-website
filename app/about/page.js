import Honeycomb from "@/components/Honeycomb";
import { CTA, PageHero, SectionHead, Stat } from "@/components/ui";
import { company, whyUs, nest, stats } from "@/data/site";

export const metadata = { title: "About us" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>Peaceful living with <em>healthy returns</em></>} text={company.intro} image="/images/photos/naturesyde/4.jpg" crumbs={[["About"]]} />
      <section className="section">
        <div className="container grid-2">
          <Honeycomb cols={2} gap={3} className="hc-media" items={[
            { img: "/images/photos/naturesyde/3.jpg", alt: "Naturesyde land with mountain views, Nashik", label: "Naturesyde" },
            { top: "12+ years", title: "Thoughtful by nature", tone: "olive" },
            { img: "/images/photos/greensyde/1.jpg", alt: "Greensyde, Pimplad", label: "Greensyde" },
            { img: "/images/photos/hillsyde/2.jpg", alt: "Hillsyde, Igatpuri", label: "Hillsyde" },
          ]} />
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
          <Honeycomb cols={4} className="hc-narrow" items={stats.map((s) => ({ value: s.value, label: s.label, tone: "forest" }))} />
        </div>
      </section>
      <CTA />
    </>
  );
}

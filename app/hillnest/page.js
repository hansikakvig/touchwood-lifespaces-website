import Link from "next/link";
import Honeycomb from "@/components/Honeycomb";
import { CTA, Gallery, PageHero, SectionHead, Stat } from "@/components/ui";
import { hillnest, nest } from "@/data/site";

export const metadata = { title: "Hillnest · Resort villas in Igatpuri" };

export default function Hillnest() {
  return (
    <>
      <PageHero
        eyebrow={hillnest.sub}
        title={<>Live where you <em>holiday</em></>}
        text={hillnest.intro}
        image="/images/photos/hillnest/1.jpg"
        logo="/images/hillnest-logo.png"
        crumbs={[["Hillnest"]]}
      />
      <section className="section">
        <div className="container">
          <Honeycomb cols={3} className="hc-narrow" items={hillnest.specs.map((s, i) => ({ value: s.value, label: s.label, tone: i % 2 ? "forest" : "sand" }))} />
        </div>
      </section>

      <section className="section white">
        <div className="container grid-2">
          <Honeycomb cols={2} gap={3} className="hc-media" items={[
            { img: "/images/photos/hillnest/3.jpg", alt: "Hillnest layout", label: "The layout" },
            { img: "/images/photos/hillnest/5.jpg", alt: "Central green court", label: "Green court" },
            { value: "50%", label: "Open green space", tone: "olive" },
            { img: "/images/photos/hillnest/4.jpg", alt: "Hillnest villa", label: "Villas" },
          ]} />
          <div>
            <SectionHead eyebrow="The layout" title={<>Villas around a <em>green heart</em></>} text="Eighteen 3 BHK villas, each with a private pool and interiors included, face a landscaped central court. Half the estate stays open and green." />
            <ul className="checks" style={{ gridTemplateColumns: "1fr" }} data-reveal>
              {hillnest.green.map((g) => <li key={g}>{g}</li>)}
            </ul>
            <p className="small" style={{ marginTop: "1.5rem" }}>Floor plans coming soon.</p>
          </div>
        </div>
      </section>

      <section className="section dark nest-sec">
        <div className="container">
          <SectionHead center light eyebrow="The Touchwood standard" title={<>Hillnest is a <em>NEST</em></>} text="Every Touchwood community is planned to be nature integrated, environment conscious, spacious and thoughtful." />
          <div className="nest-hex" data-reveal="zoom">
            {nest.map((n) => <div key={n.letter} className="hex"><span>{n.letter}</span><p>{n.word}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Gallery" title="A first look" />
          <Gallery slug="hillnest" name="Hillnest" />
        </div>
      </section>

      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="Amenities" title={<>Everything a resort has, <em>at home</em></>} />
          <Honeycomb cols={6} items={hillnest.amenities.map((a, i) => ({ top: String(i + 1).padStart(2, "0"), title: a, tone: i % 3 === 1 ? "forest" : "sand" }))} />
        </div>
      </section>

      <section className="band">
        <div className="band-bg" style={{ backgroundImage: "url(/images/photos/hillnest/2.jpg)" }} />
        <div className="container grid-2">
          <div className="band-panel" data-reveal="left">
            <p className="eyebrow light">Live or host</p>
            <h2>A home that <em>earns</em> when you are away</h2>
            <p style={{ marginTop: "1.2rem", opacity: 0.82 }}>{hillnest.hosting}</p>
            <div className="btn-row">
              <a href={hillnest.tour} target="_blank" rel="noreferrer" className="btn btn-ivory">Take the 360° tour</a>
              <Link href="/contact" className="btn btn-glass">Request an invitation</Link>
            </div>
          </div>
          <div data-reveal="right">
            <h4 style={{ color: "var(--olive)" }}>Location</h4>
            <p style={{ marginBottom: "1.5rem", opacity: 0.85 }}>{hillnest.address}</p>
            <div className="band-specs" style={{ gridTemplateColumns: "1fr 1fr" }}>
              {hillnest.distances.map((d) => (
                <div key={d.place}><strong>{d.value}</strong><span>to {d.place}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTA title="Hillnest is by invitation" text="Call, WhatsApp or write to us to request a private visit." image="/images/photos/hillnest/4.jpg" />
    </>
  );
}

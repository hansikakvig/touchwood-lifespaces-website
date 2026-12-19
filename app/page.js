import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ProjectTabs from "@/components/ProjectTabs";
import { CTA, SectionHead, Stat } from "@/components/ui";
import { nest, testimonials, hillnest, igatpuri, whyUs, attractions } from "@/data/site";

const keyStats = [
  { value: "12+", label: "Years of experience" },
  { value: "25+", label: "Projects completed" },
  { value: "1,200+", label: "Happy clients" },
  { value: "2M", label: "Sq. ft. under development" },
];

const land = [
  { img: "/images/photos/naturesyde/2.jpg", name: "Naturesyde", place: "Raigadnagar, Nashik", note: "20 acres · 2,500–4,000 sq. ft. plots", href: "/naturesyde" },
  { img: "/images/photos/greensyde/1.jpg", name: "Greensyde", place: "Pimplad, Nashik", note: "NA plots near Sinhasth Road", href: "/projects/greensyde" },
  { img: "/images/photos/hillsyde/1.jpg", name: "Hillsyde", place: "Igatpuri", note: "800 m from the highway", href: "/projects/hillsyde" },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Intro */}
      <section className="section">
        <div className="container">
          <div className="intro">
            <div>
              <p className="eyebrow" data-reveal>About Touchwood Lifespaces</p>
              <p className="statement" data-reveal>
                We turn untouched land in the Sahyadris into <em>title-clear</em> plots and homes, planned around the view.
              </p>
            </div>
            <div data-reveal style={{ "--rd": "120ms" }}>
              <p className="muted">
                For over twelve years we have developed NA plots, resort plots, organic farms and villas in Igatpuri and Nashik.
                Each project is built around one element of nature, and we are the team behind Touchwood Bliss.
              </p>
              <p style={{ marginTop: "1.6rem" }}><Link href="/about" className="link-arrow">Our story</Link></p>
            </div>
          </div>
          <div className="stats">
            {keyStats.map((s, i) => <Stat key={s.label} {...s} delay={i * 90} />)}
          </div>
        </div>
      </section>

      {/* Land */}
      <section className="section white">
        <div className="container">
          <div className="grid-2">
            <div className="img-reveal" data-reveal style={{ aspectRatio: "4/3.3" }}>
              <img src="/images/photos/naturesyde/3.jpg" alt="Open land at Naturesyde, Nashik" />
            </div>
            <div>
              <SectionHead eyebrow="Land first" title={<>Own a piece of the <em>Sahyadris</em></>} text="Clear-title NA plots with roads, water and power in place. Build your bungalow when you are ready, or hold the land as it grows in value." />
              <ul className="checks" style={{ gridTemplateColumns: "1fr" }} data-reveal>
                <li>Title-clear, with title reports going back to 1952</li>
                <li>Roads, water and electricity planned in</li>
                <li>Near the Samruddhi Mahamarg and Mumbai–Agra Highway</li>
              </ul>
              <p style={{ marginTop: "2rem" }} data-reveal><Link href="/invest" className="link-arrow">Why invest in land</Link></p>
            </div>
          </div>
          <div className="land-row">
            {land.map((l, i) => (
              <Link key={l.name} href={l.href} className="land" data-reveal style={{ "--rd": `${i * 100}ms` }}>
                <div className="land-img"><img src={l.img} alt={`${l.name}, ${l.place}`} loading="lazy" /></div>
                <div className="land-text">
                  <h3>{l.name}</h3>
                  <span>{l.place}</span>
                  <small>{l.note}</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Projects" title={<>Eleven places, <em>one</em> element of nature each</>} />
            <Link href="/projects" className="link-arrow" data-reveal>View all projects</Link>
          </div>
          <ProjectTabs />
        </div>
      </section>

      {/* Hillnest */}
      <section className="band">
        <div className="band-bg" style={{ backgroundImage: "url(/images/photos/hillnest/1.jpg)" }} />
        <div className="container">
          <div className="band-panel" data-reveal="left">
            <img src="/images/hillnest-logo.png" alt="Hillnest" className="band-logo" />
            <p className="eyebrow light">Featured · Bliss 3.0</p>
            <h2>A private villa community <em>next to Touchwood Bliss</em></h2>
            <div className="band-specs">
              {hillnest.specs.slice(0, 3).map((s) => (
                <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
              ))}
            </div>
            <div className="btn-row">
              <Link href="/hillnest" className="btn btn-ivory">Discover Hillnest</Link>
              <a href={hillnest.tour} target="_blank" rel="noreferrer" className="btn btn-glass">360° virtual tour</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Why Touchwood" title={<>Built on trust, <em>designed</em> by nature</>} />
          <div className="why-grid">
            {whyUs.slice(0, 4).map((w, i) => (
              <div key={w.title} data-reveal style={{ "--rd": `${i * 90}ms` }}>
                <span className="num">0{i + 1}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEST */}
      <section className="section dark">
        <div className="container">
          <SectionHead center light eyebrow="Our standard" title={<>Every project is a <em>NEST</em></>} />
          <div className="nest" data-reveal="zoom">
            {nest.map((n) => (
              <div key={n.letter}><span>{n.letter}</span><p>{n.word}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Igatpuri */}
      <section className="section white">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Why Igatpuri" title={igatpuri.headline} />
            <Link href="/why-igatpuri" className="link-arrow" data-reveal>Explore Igatpuri</Link>
          </div>
          <div className="mosaic mosaic-5">
            {[attractions[0], attractions[1], attractions[2], attractions[3], attractions[4]].map((a, i) => (
              <figure key={a.name} data-reveal style={{ "--rd": `${i * 70}ms` }}>
                <img src={a.img} alt={a.name} loading="lazy" />
                <figcaption><small>{a.type}</small>{a.name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="dist">
            {igatpuri.connectivity.map((c, i) => (
              <div key={c.place} data-reveal style={{ "--rd": `${i * 80}ms` }}>
                <strong>{c.value}</strong><span>to {c.place}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Client stories" title={<>Trusted by <em>1,200+</em> families</>} />
          <div className="quotes">
            {[testimonials[3], testimonials[2], testimonials[6]].map((t, i) => (
              <figure key={t.name} className="quote" data-reveal style={{ "--rd": `${i * 90}ms` }}>
                <p>“{t.quote}”</p>
                <footer>
                  <i>{t.name[0]}</i>
                  <div><strong>{t.name}</strong><span>{t.role}</span></div>
                </footer>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTA image="/images/photos/valleysyde/1.jpg" />
    </>
  );
}

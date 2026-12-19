import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { CTA, SectionHead, Stat } from "@/components/ui";
import { nest, testimonials, hillnest, igatpuri, whyUs, attractions, projects, cover } from "@/data/site";

const keyStats = [
  { value: "12+", label: "Years of experience" },
  { value: "25+", label: "Projects completed" },
  { value: "1,200+", label: "Happy clients" },
  { value: "2M", label: "Sq. ft. under development" },
];

const showcase = [
  { slug: "naturesyde", name: "Naturesyde", tagline: "20 acres beside a forest hill", place: "Raigadnagar, Nashik", kind: "NA plots", href: "/naturesyde", img: "/images/photos/naturesyde/1.jpg" },
  ...projects
    .filter((p) => p.status !== "upcoming")
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      tagline: p.tagline,
      place: p.location,
      kind: p.status === "completed" ? "Completed" : "Ongoing",
      href: `/projects/${p.slug}`,
      img: cover(p.slug),
    })),
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Intro: words light up while scrolling */}
      <section className="section intro-section">
        <div className="container">
          <p className="eyebrow" data-reveal>About Touchwood Lifespaces</p>
          <p className="statement big" data-highlight>
            For over twelve years we have turned untouched land in the Sahyadris into title-clear plots and nature-inspired
            homes, each planned around its view and built around one element of nature.
          </p>
          <div className="stats">
            {keyStats.map((s, i) => <Stat key={s.label} {...s} delay={i * 90} />)}
          </div>
        </div>
      </section>

      {/* Pinned horizontal showcase */}
      <section className="hs" data-hscroll>
        <div className="hs-sticky">
          <div className="container hs-head">
            <div>
              <p className="eyebrow">Our projects</p>
              <h2>Places shaped by <em>nature</em></h2>
            </div>
            <div className="hs-side">
              <span className="hs-progress"><i /></span>
              <Link href="/projects" className="link-arrow">All projects</Link>
            </div>
          </div>
          <div className="hs-track">
            {showcase.map((p, k) => (
              <Link key={p.slug} href={p.href} className="hs-card">
                <img src={p.img} alt={`${p.name}, ${p.place}`} loading={k < 3 ? "eager" : "lazy"} />
                <span className="hs-num">{String(k + 1).padStart(2, "0")}</span>
                <span className="hs-kind">{p.kind}</span>
                <div className="hs-info">
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                  <small>{p.place}</small>
                </div>
                <span className="hs-go" aria-hidden>↗</span>
              </Link>
            ))}
            <Link href="/projects?status=upcoming" className="hs-card hs-more">
              <span className="hs-kind">Coming soon</span>
              <div className="hs-info">
                <h3>Forestsyde, Lakesyde, Brooksyde, Valleysyde</h3>
                <p>Four new projects near Bhavali Dam</p>
                <small>Register your interest →</small>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Land: layered parallax images */}
      <section className="section white land-section">
        <div className="container grid-2">
          <div className="layers">
            <div className="layer-a img-reveal" data-reveal>
              <img src="/images/photos/naturesyde/3.jpg" alt="Open land at Naturesyde" />
            </div>
            <div className="layer-b" data-parallax="0.12">
              <img src="/images/photos/greensyde/1.jpg" alt="Greensyde from above" />
            </div>
            <div className="layer-badge" data-parallax="-0.08">
              <strong>1952</strong>
              <span>Title reports going back to</span>
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Land first" title={<>Own a piece of the <em>Sahyadris</em></>} text="Clear-title NA plots with roads, water and power in place. Build your bungalow when you are ready, or hold the land as it grows in value." />
            <ul className="checks" style={{ gridTemplateColumns: "1fr" }} data-reveal>
              <li>Title-clear, with title reports going back to 1952</li>
              <li>Roads, water and electricity planned in</li>
              <li>Near the Samruddhi Mahamarg and Mumbai–Agra Highway</li>
            </ul>
            <div className="btn-row" data-reveal>
              <Link href="/invest" className="btn btn-forest" data-magnetic>Why invest in land</Link>
              <Link href="/naturesyde" className="btn btn-line" data-magnetic>See Naturesyde</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hillnest: image grows to full width */}
      <section className="expand-wrap">
        <div className="expand" data-expand>
          <div className="expand-bg" data-parallax="-0.2" style={{ backgroundImage: "url(/images/photos/hillnest/1.jpg)" }} />
          <div className="container expand-content">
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
                <Link href="/hillnest" className="btn btn-ivory" data-magnetic>Discover Hillnest</Link>
                <a href={hillnest.tour} target="_blank" rel="noreferrer" className="btn btn-glass" data-magnetic>360° virtual tour</a>
              </div>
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
              <div key={w.title} data-reveal style={{ "--rd": `${i * 110}ms` }}>
                <span className="num">0{i + 1}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEST */}
      <section className="section dark nest-section">
        <div className="nest-glow" aria-hidden />
        <div className="container">
          <SectionHead center light eyebrow="Our standard" title={<>Every project is a <em>NEST</em></>} />
          <div className="nest">
            {nest.map((n, i) => (
              <div key={n.letter} data-reveal style={{ "--rd": `${i * 120}ms` }}><span>{n.letter}</span><p>{n.word}</p></div>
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
            {attractions.slice(0, 5).map((a, i) => (
              <figure key={a.name} className="img-reveal" data-reveal style={{ "--rd": `${i * 90}ms` }}>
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
              <figure key={t.name} className="quote" data-reveal style={{ "--rd": `${i * 110}ms` }}>
                <span className="quote-mark" aria-hidden>“</span>
                <p>{t.quote}</p>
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

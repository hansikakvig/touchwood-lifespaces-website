import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ProjectShowcase from "@/components/ProjectShowcase";
import QuoteSlider from "@/components/QuoteSlider";
import { CTA, Stat } from "@/components/ui";
import { company, nest, hillnest, naturesyde, igatpuri, invest, whyUs, attractions, posts } from "@/data/site";
import { postImage } from "@/data/images";

const keyStats = [
  { value: "12+", label: "Years of experience" },
  { value: "25+", label: "Projects completed" },
  { value: "1,200+", label: "Happy clients" },
  { value: "2M", label: "Sq. ft. under development" },
];

export default function Home() {
  const latest = posts.slice(0, 3);
  return (
    <>
      <HeroSlider />

      {/* 1. Philosophy */}
      <section className="phil">
        <div className="container phil-grid">
          <div className="phil-text">
            <p className="eyebrow" data-reveal>Thoughtful by nature</p>
            <h2 data-reveal>We don&rsquo;t build on nature. <em>We build around it.</em></h2>
            <p className="phil-lead" data-reveal>
              For over twelve years, Touchwood Lifespaces has turned untouched land in Igatpuri and Nashik into
              title-clear plots, resort plots, organic farms and homes. Every project is planned around one element of
              nature and the view it gives you.
            </p>
            <p className="muted" data-reveal>
              We are also the team behind Touchwood Bliss, India&rsquo;s first pure-veg nature retreat, with 8,000+
              Google reviews and a 4.8 rating. So we know what it takes to make a place people love coming back to.
            </p>
            <div className="phil-links" data-reveal>
              <Link href="/about" className="link-arrow">Our story</Link>
              <Link href="/projects" className="link-arrow">Explore projects</Link>
            </div>
          </div>

          <div className="phil-media">
            <figure className="pm-main reveal-img" data-reveal>
              <img src="/images/photos/naturesyde/2.jpg" alt="Open land and hills at Naturesyde, Nashik" data-parallax="0.06" />
            </figure>
            <figure className="pm-small reveal-img" data-reveal style={{ "--rd": "200ms" }}>
              <img src="/images/photos/mountainsyde/2.jpg" alt="Mountainsyde villas and pool at Touchwood Bliss" />
            </figure>
            <p className="pm-cap" data-reveal>Naturesyde · Raigadnagar, Nashik</p>
          </div>
        </div>

        <div className="container stats stats-line">
          {keyStats.map((s, i) => <Stat key={s.label} {...s} delay={i * 90} />)}
        </div>
      </section>

      {/* 2. Projects index */}
      <section className="section dark showcase">
        <div className="container">
          <div className="head-row">
            <div className="section-head" data-reveal>
              <p className="eyebrow light">Our projects</p>
              <h2>Eleven places, <em>each with its own element</em></h2>
            </div>
            <p className="head-aside" data-reveal>
              Hill, river, farm, meadow, forest, lake. Hover a name to see the place, or open it for the full story.
            </p>
          </div>
          <ProjectShowcase />
        </div>
      </section>

      {/* 3. Signature: Hillnest */}
      <section className="sig">
        <div className="container">
          <div className="sig-head">
            <div data-reveal>
              <p className="eyebrow">Signature project · Bliss 3.0</p>
              <h2>Hillnest, <em>a private villa community</em></h2>
            </div>
            <p className="muted" data-reveal style={{ "--rd": "120ms" }}>{hillnest.intro}</p>
          </div>

          <div className="sig-stage">
            <figure className="sig-main reveal-img" data-reveal>
              <img src="/images/photos/hillnest/2.jpg" alt="Hillnest resort villas at sunset, Igatpuri" data-parallax="0.05" />
            </figure>
            <div className="sig-card" data-reveal style={{ "--rd": "150ms" }}>
              <img src="/images/hillnest-logo.png" alt="Hillnest" className="sig-logo" />
              <dl className="sig-specs">
                {hillnest.specs.map((s) => (
                  <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
                ))}
              </dl>
              <div className="btn-row">
                <Link href="/hillnest" className="btn btn-forest">Discover Hillnest</Link>
                <a href={hillnest.tour} target="_blank" rel="noreferrer" className="btn btn-line">360° virtual tour</a>
              </div>
            </div>
          </div>

          <div className="sig-row">
            <figure data-reveal>
              <div className="zoom"><img src="/images/photos/hillnest/5.jpg" alt="Landscaped central green court at Hillnest" loading="lazy" /></div>
              <figcaption>22,000 sq. ft. central green court</figcaption>
            </figure>
            <figure data-reveal style={{ "--rd": "120ms" }}>
              <div className="zoom"><img src="/images/photos/hillnest/4.jpg" alt="A Hillnest villa" loading="lazy" /></div>
              <figcaption>3 BHK villas with a private pool</figcaption>
            </figure>
            <figure data-reveal style={{ "--rd": "240ms" }}>
              <div className="zoom"><img src="/images/photos/hillnest/6.jpg" alt="Gated entry at Hillnest" loading="lazy" /></div>
              <figcaption>Gated entry with security</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Land */}
      <section className="land2">
        <div className="container">
          <div className="land2-a">
            <figure className="reveal-img l2-img" data-reveal>
              <img src="/images/photos/naturesyde/3.jpg" alt="Naturesyde NA plots with mountain views, Nashik" data-parallax="0.05" />
            </figure>
            <div className="l2-text" data-reveal style={{ "--rd": "120ms" }}>
              <p className="eyebrow">Land first · Naturesyde</p>
              <h2>Own a piece of <em>the Sahyadris</em></h2>
              <p className="muted">{naturesyde.intro}</p>
              <dl className="l2-specs">
                {naturesyde.specs.map((s) => (
                  <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
                ))}
              </dl>
              <Link href="/naturesyde" className="btn btn-forest">Discover Naturesyde</Link>
            </div>
          </div>

          <div className="land2-b">
            <div className="l2-text" data-reveal>
              <p className="eyebrow">Nashik growth corridor · Greensyde</p>
              <h3>NA plots in Pimplad, near Vilholi</h3>
              <p className="muted">
                Close to Sinhasth Road and the Mumbai–Agra Highway, with essential services 3–4 km away, in one of the
                city&rsquo;s fastest-growing corridors.
              </p>
              <Link href="/projects/greensyde" className="link-arrow">View Greensyde</Link>
            </div>
            <figure className="reveal-img l2-img2" data-reveal style={{ "--rd": "120ms" }}>
              <img src="/images/photos/greensyde/4.jpg" alt="Roads laid out at Greensyde, Pimplad" />
            </figure>
            <figure className="reveal-img l2-img3" data-reveal style={{ "--rd": "240ms" }}>
              <img src="/images/photos/hillsyde/1.jpg" alt="Hillsyde, Igatpuri" />
              <figcaption>Hillsyde · 800 m from the highway</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. Igatpuri */}
      <section className="place">
        <div className="container place-grid">
          <div className="place-text">
            <p className="eyebrow light" data-reveal>Location · Igatpuri</p>
            <h2 data-reveal>The wellness and <em>investment capital</em> of India</h2>
            <p className="place-lead" data-reveal>{igatpuri.intro}</p>
            <ul className="place-dist">
              {igatpuri.connectivity.map((c, i) => (
                <li key={c.place} data-reveal style={{ "--rd": `${i * 80}ms` }}>
                  <span>{c.place}</span><strong>{c.value}</strong>
                </li>
              ))}
            </ul>
            <Link href="/why-igatpuri" className="btn btn-ivory" data-reveal>Explore Igatpuri</Link>
          </div>
          <div className="place-media">
            {[attractions[0], attractions[1], attractions[2], attractions[3]].map((a, i) => (
              <figure key={a.name} className={`pl pl-${i + 1}`} data-reveal style={{ "--rd": `${i * 110}ms` }}>
                <img src={a.img} alt={a.name} loading="lazy" />
                <figcaption><small>{a.type}</small>{a.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Touchwood + NEST */}
      <section className="section why2">
        <div className="container why2-grid">
          <div className="why2-side">
            <p className="eyebrow" data-reveal>Why Touchwood</p>
            <h2 data-reveal>Built on trust, <em>designed by nature</em></h2>
            <div className="nest2" data-reveal>
              {nest.map((n) => (
                <div key={n.letter}><span>{n.letter}</span><small>{n.word}</small></div>
              ))}
            </div>
            <p className="muted small" data-reveal>Every Touchwood project is a NEST.</p>
          </div>
          <ol className="why2-list">
            {whyUs.slice(0, 6).map((w, i) => (
              <li key={w.title} data-reveal style={{ "--rd": `${(i % 2) * 80}ms` }}>
                <span>0{i + 1}</span>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Invest */}
      <section className="inv">
        <div className="inv-bg"><img src="/images/photos/naturesyde/1.jpg" alt="" data-parallax="0.08" /></div>
        <div className="container">
          <div className="inv-head" data-reveal>
            <p className="eyebrow light">Investment</p>
            <h2>Peaceful living with <em>healthy returns</em></h2>
          </div>
          <div className="inv-grid">
            {[invest.mumbai, invest.nashik].map((x, i) => (
              <div key={x.title} className="inv-card" data-reveal style={{ "--rd": `${i * 120}ms` }}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
                <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="btn-row" data-reveal>
            <Link href="/invest" className="btn btn-ivory">Discover your space</Link>
            <Link href="/contact" className="btn btn-glass">Talk to an advisor</Link>
          </div>
        </div>
      </section>

      {/* 8. Client words */}
      <section className="section quotes2">
        <div className="container quotes2-grid">
          <div data-reveal>
            <p className="eyebrow">Client stories</p>
            <h2>Trusted by <em>1,200+</em> families</h2>
            <p className="muted" style={{ marginTop: "1.2rem" }}>{company.promise}.</p>
          </div>
          <div data-reveal style={{ "--rd": "120ms" }}><QuoteSlider /></div>
        </div>
      </section>

      {/* 9. Journal */}
      <section className="section journal2">
        <div className="container">
          <div className="head-row">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Journal</p>
              <h2>Notes on land, <em>living and value</em></h2>
            </div>
            <Link href="/blog" className="link-arrow" data-reveal>All articles</Link>
          </div>
          <div className="j2">
            {latest.map((p, i) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className={`j2-item j2-${i + 1}`} data-reveal style={{ "--rd": `${i * 100}ms` }}>
                <div className="zoom"><img src={postImage(p)} alt="" loading="lazy" /></div>
                <span className="post-tag">{p.tag}</span>
                <h3>{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        image="/images/photos/valleysyde/1.jpg"
        title="Discover your space in the Sahyadris"
        text="Book a site visit to Igatpuri or Nashik. We'll walk you through the land, the views and the paperwork."
      />
    </>
  );
}

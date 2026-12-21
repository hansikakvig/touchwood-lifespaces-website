import Link from "next/link";
import { cover, photoCount } from "@/data/site";

export function Eyebrow({ children, light }) {
  return <p className={light ? "eyebrow light" : "eyebrow"}>{children}</p>;
}

// Full-bleed photo header for inner pages.
export function PageHero({ eyebrow, title, text, image, logo, crumbs = [] }) {
  return (
    <section className="page-hero" data-hero>
      <div className="page-hero-bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="hero-shade" />
      <div className="container page-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map(([l, h]) => (
            <span key={l}> / {h ? <Link href={h}>{l}</Link> : l}</span>
          ))}
        </nav>
        {logo && <img src={logo} alt="" className="page-hero-logo fade-up" />}
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="fade-up">{title}</h1>
        {text && <p className="page-hero-text fade-up" style={{ animationDelay: "120ms" }}>{text}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, center, light }) {
  return (
    <div className={`section-head ${center ? "center" : ""}`} data-reveal>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p className="muted">{text}</p>}
    </div>
  );
}

const statusLabel = { completed: "Completed", ongoing: "Ongoing", upcoming: "Coming soon" };

export function ProjectCard({ p }) {
  return (
    <Link href={`/projects/${p.slug}`} className="pcard">
      <div className="pcard-img">
        <img src={cover(p.slug)} alt={`${p.name}, ${p.location}`} loading="lazy" />
        <span className={`tag tag-${p.status}`}>{statusLabel[p.status]}</span>
        <span className="pcard-arrow" aria-hidden>↗</span>
      </div>
      <div className="pcard-body">
        <div>
          <img className="pcard-logo" src={`/images/projects/${p.slug}.png`} alt="" loading="lazy" />
          <h3 className="sr-only">{p.name}</h3>
          <p className="pcard-tag">{p.tagline}</p>
        </div>
        <p className="pcard-meta">
          <span>{p.location}</span>
          <span>{p.highway} to highway</span>
        </p>
      </div>
    </Link>
  );
}

export function Stat({ value, label, delay = 0 }) {
  return (
    <div className="stat" data-reveal style={{ "--rd": `${delay}ms` }}>
      <span className="stat-value" data-count={value}>{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export function Gallery({ slug, name }) {
  const n = photoCount[slug] || 0;
  if (n < 2) return null;
  return (
    <div className={`gallery g${Math.min(n, 5)}`}>
      {Array.from({ length: n }, (_, i) => (
        <figure key={i} data-reveal style={{ "--rd": `${i * 80}ms` }}>
          <img src={`/images/photos/${slug}/${i + 1}.jpg`} alt={`${name} photo ${i + 1}`} loading="lazy" />
        </figure>
      ))}
    </div>
  );
}

export function CTA({
  title = "Find your piece of nature",
  text = "Book a site visit to Igatpuri or Nashik. We'll walk you through the land, the views and the paperwork.",
  image = "/images/photos/naturesyde/3.jpg",
}) {
  return (
    <section className="cta">
      <div className="container cta-grid">
        <div className="cta-inner" data-reveal>
          <p className="eyebrow">Visit us</p>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn-forest">Book a site visit</Link>
            <a href="tel:+917030060922" className="link-arrow">or call +91 7030060922</a>
          </div>
        </div>
        <figure className="hex cta-hex" data-reveal="zoom"><img src={image} alt="" loading="lazy" /></figure>
      </div>
    </section>
  );
}

// The home page's closing band, as in the first version: deep green, text left, actions right.
export function CTABand({ title = "Find your piece of nature", text = "Book a site visit to Igatpuri or Nashik. We'll show you the land, the views and the paperwork." }) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner" data-reveal>
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link href="/contact" className="btn btn-ivory">Book a site visit</Link>
          <a href="tel:+917030060922" className="btn btn-glass">Call +91 7030060922</a>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} data-reveal style={{ "--rd": `${i * 50}ms` }}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}


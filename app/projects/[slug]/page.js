import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery, ProjectCard } from "@/components/ui";
import Honeycomb from "@/components/Honeycomb";
import { projects, cover, photos } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.name} · ${p.location}` : "Project" };
}

const statusLabel = { completed: "Completed", ongoing: "Ongoing", upcoming: "Coming soon" };

export default async function Project({ params }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  const p = projects[idx];
  if (!p) notFound();
  const next = projects[(idx + 1) % projects.length];
  const pics = photos(p.slug);
  const second = pics[1] || pics[0];
  const third = pics[2] || null;
  const others = projects.filter((x) => x.slug !== p.slug && x.slug !== next.slug && x.status === p.status).slice(0, 3);

  return (
    <>
      <section className="ph" data-hero>
        <div className="ph-bg"><img src={cover(p.slug)} alt={`${p.name}, ${p.location}`} /></div>
        <div className="xhero-shade" />
        <div className="container ph-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/projects">Projects</Link> / {p.name}
          </nav>
          <p className="xhero-kicker">{String(idx + 1).padStart(2, "0")} · {statusLabel[p.status]} project</p>
          <h1 className="fade-up">{p.name}</h1>
          <p className="ph-tag fade-up" style={{ animationDelay: "150ms" }}>{p.tagline}</p>
        </div>
        <div className="container ph-facts">
          <div><span>Location</span><strong>{p.location}</strong></div>
          <div><span>Landmark</span><strong>{p.landmark}</strong></div>
          <div><span>To the highway</span><strong>{p.highway}</strong></div>
          <div><span>Status</span><strong>{statusLabel[p.status]}</strong></div>
        </div>
      </section>

      <section className="section pov">
        <div className="container pov-grid">
          <div className="pov-text">
            <img src={`/images/projects/${p.slug}.png`} alt={`${p.name} logo`} className="pov-logo" data-reveal />
            <p className="eyebrow" data-reveal>Overview · the {p.element}</p>
            <h2 data-reveal>{p.tagline}</h2>
            <p className="pov-lead" data-reveal>{p.description}</p>
            {p.features.length > 0 && (
              <div className="pov-hc">
                <Honeycomb cols={3} items={p.features.map((f, i) => ({ top: String(i + 1).padStart(2, "0"), title: f, tone: i % 2 ? "forest" : "sand" }))} />
              </div>
            )}
            <div className="btn-row" data-reveal>
              <Link href="/contact" className="btn btn-forest">{p.status === "upcoming" ? "Register interest" : "Enquire now"}</Link>
              <a href="tel:+917030060922" className="btn btn-line">Call +91 7030060922</a>
            </div>
          </div>
          <div className="pov-media2">
            <Honeycomb cols={2} gap={3} className="hc-media" items={[
              { img: second, alt: p.name },
              { value: p.highway, label: "to the highway", tone: "olive" },
              { top: statusLabel[p.status], title: p.landmark, tone: "forest" },
              { img: third || cover(p.slug), alt: p.name },
            ]} />
          </div>
        </div>
      </section>

      {pics.length > 3 && (
        <section className="section pgal">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Gallery</p>
              <h2>Inside <em>{p.name}</em></h2>
            </div>
            <Gallery slug={p.slug} name={p.name} />
          </div>
        </section>
      )}

      <section className="ploc">
        <div className="container ploc-grid">
          <div data-reveal>
            <p className="eyebrow light">Location</p>
            <h2>{p.location}</h2>
            <p>{p.landmark} · {p.highway} from the highway. Igatpuri is 2.5–3 hours from Mumbai and about an hour from Nashik.</p>
          </div>
          <div className="btn-row" data-reveal>
            <Link href="/contact" className="btn btn-ivory">Book a site visit</Link>
            <Link href="/why-igatpuri" className="btn btn-glass">Why Igatpuri</Link>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Keep exploring</p>
              <h2>More <em>{statusLabel[p.status].toLowerCase()}</em> projects</h2>
            </div>
            <div className="grid-3">{others.map((o) => <ProjectCard key={o.slug} p={o} />)}</div>
          </div>
        </section>
      )}

      <Link href={`/projects/${next.slug}`} className="pnext">
        <img src={cover(next.slug)} alt="" loading="lazy" />
        <div className="container pnext-inner">
          <span>Next project</span>
          <strong>{next.name} <i aria-hidden>→</i></strong>
          <em>{next.tagline}</em>
        </div>
      </Link>
    </>
  );
}

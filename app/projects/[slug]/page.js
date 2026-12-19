import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, Gallery, ProjectCard, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/ui";
import { projects, cover } from "@/data/site";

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
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== p.slug && x.status === p.status).slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow={`${statusLabel[p.status]} project`}
        title={p.name}
        text={p.tagline}
        image={cover(p.slug)}
        crumbs={[["Projects", "/projects"], [p.name]]}
      />
      <div className="container">
        <div className="info-bar" data-reveal>
          <div><span>Location</span><strong>{p.location}</strong></div>
          <div><span>Landmark</span><strong>{p.landmark}</strong></div>
          <div><span>To highway</span><strong>{p.highway}</strong></div>
          <div><span>Status</span><strong>{statusLabel[p.status]}</strong></div>
        </div>
      </div>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <img src={`/images/projects/${p.slug}.png`} alt={`${p.name} logo`} style={{ height: 70, width: "auto", marginBottom: "2rem" }} data-reveal />
            <SectionHead eyebrow="Overview" title={p.tagline} />
          </div>
          <div data-reveal="right">
            <p className="lead" style={{ fontSize: "1.2rem" }}>{p.description}</p>
            {p.features.length > 0 && (
              <>
                <h4 style={{ margin: "2.5rem 0 1.2rem", color: "var(--green)" }}>Highlights</h4>
                <ul className="checks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </>
            )}
            <div className="btn-row">
              <Link href="/contact" className="btn btn-forest">{p.status === "upcoming" ? "Register interest" : "Enquire now"}</Link>
              <a href="tel:+917030060922" className="btn btn-line">Call us</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section white" style={{ paddingTop: 0, background: "transparent" }}>
        <div className="container"><Gallery slug={p.slug} name={p.name} /></div>
      </section>

      {others.length > 0 && (
        <section className="section white">
          <div className="container">
            <SectionHead eyebrow="Keep exploring" title={<>More <em>{statusLabel[p.status].toLowerCase()}</em> projects</>} />
            <div className="grid-3">{others.map((o) => <ProjectCard key={o.slug} p={o} />)}</div>
          </div>
        </section>
      )}
      <CTA image={cover(p.slug)} />
    </>
  );
}

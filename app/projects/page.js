import Link from "next/link";
import { CTA, PageHero, ProjectCard } from "@/components/ui";
import { projects } from "@/data/site";
import Honeycomb from "@/components/Honeycomb";

export const metadata = { title: "Projects" };

const tabs = [
  ["all", "All"],
  ["ongoing", "Ongoing"],
  ["completed", "Completed"],
  ["upcoming", "Upcoming"],
];
const heroCopy = {
  completed: { label: "Completed", title: <>Completed, <em>lived in</em> and loved</>, text: "Retreats at Touchwood Bliss, Igatpuri, that families already enjoy.", image: "/images/photos/farmsyde/1.jpg" },
  ongoing: { label: "Ongoing", title: <>Ongoing, <em>ready</em> to walk</>, text: "Villa and plot communities across Igatpuri and Nashik, open for site visits now.", image: "/images/photos/hillsyde/1.jpg" },
  upcoming: { label: "Upcoming", title: <>Upcoming, <em>coming soon</em></>, text: "Four new projects on the way in Igatpuri. Register early to hear first.", image: "/images/photos/forestsyde/1.jpg" },
};
const typeLabel = { plots: "NA plots", villas: "Villas & bungalows", resort: "Resort stays" };

export default async function Projects({ searchParams }) {
  const sp = (await searchParams) || {};
  const status = sp.status || "all";
  const type = sp.type;
  const location = sp.location;
  let list = projects;
  if (status !== "all") list = list.filter((p) => p.status === status);
  if (type) list = list.filter((p) => p.type === type);
  if (location) list = list.filter((p) => (location === "nashik" ? /nashik/i.test(p.location) : !/nashik/i.test(p.location)));
  const showNaturesyde = (!type || type === "plots") && (!location || location === "nashik") && (status === "all" || status === "ongoing");
  const keep = (k) => {
    const q = new URLSearchParams();
    if (k !== "all") q.set("status", k);
    if (type) q.set("type", type);
    if (location) q.set("location", location);
    return `/projects${q.toString() ? "?" + q : ""}`;
  };
  return (
    <>
      <PageHero
        eyebrow={status === "all" ? "Our projects" : `${heroCopy[status].label} projects`}
        title={status === "all" ? <>Eleven projects, <em>one</em> element of nature each</> : heroCopy[status].title}
        text={status === "all" ? "Completed retreats at Touchwood Bliss, ongoing villa and plot communities across Igatpuri and Nashik, and four new projects on the way." : heroCopy[status].text}
        image={status === "all" ? "/images/photos/naturesyde/4.jpg" : heroCopy[status].image}
        crumbs={status === "all" ? [["Projects"]] : [["Projects", "/projects"], [heroCopy[status].label]]}
      />
      {status === "all" && (
        <section className="section logos-sec">
        <div className="container">
          <Honeycomb cols={6} className="hc-logos" items={[
            ...projects.map((p) => ({ logo: `/images/projects/${p.slug}.png`, alt: p.name, href: `/projects/${p.slug}` })),
            { logo: "/images/logo-color.png", alt: "Touchwood Lifespaces", href: "/about" },
          ]} />
        </div>
      </section>
      )}
      <section className="section">
        <div className="container">
          <div className="filter-row">
            <div className="tabs">
              {tabs.map(([k, l]) => (
                <Link key={k} href={keep(k)} className={status === k ? "on" : ""} scroll={false}>{l}</Link>
              ))}
            </div>
            {(type || location) && (
              <p className="small">
                Showing {type ? typeLabel[type] : "all types"} in {location ? location[0].toUpperCase() + location.slice(1) : "all locations"} ·{" "}
                <Link href="/projects" className="link-arrow">Clear</Link>
              </p>
            )}
          </div>
          <div className="grid-3">
            {list.map((p, i) => (
              <div key={p.slug} className="fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                <ProjectCard p={p} />
              </div>
            ))}
            {showNaturesyde && (
              <Link href="/naturesyde" className="pcard fade-up">
                <div className="pcard-img">
                  <img src="/images/photos/naturesyde/1.jpg" alt="Naturesyde, Nashik" loading="lazy" />
                  <span className="tag tag-ongoing">NA plots</span>
                </div>
                <div className="pcard-body">
                  <div><h3>Naturesyde</h3><p className="pcard-tag">20 acres beside a forest hill</p></div>
                  <p className="pcard-meta"><span>Raigadnagar, Nashik</span><span>100 m to highway</span></p>
                </div>
              </Link>
            )}
          </div>
          {list.length === 0 && !showNaturesyde && (
            <p className="muted">No projects match that search yet. <Link href="/contact" className="link-arrow">Tell us what you need</Link></p>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}

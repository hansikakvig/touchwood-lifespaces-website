import Link from "next/link";
import { projects, cover } from "@/data/site";

const groups = [
  { key: "completed", label: "Completed", img: cover("farmsyde") },
  { key: "ongoing", label: "Ongoing", img: cover("hillsyde") },
  { key: "upcoming", label: "Upcoming", img: cover("forestsyde") },
];

// Three hexagons: Completed, Ongoing and Upcoming. Each opens its own projects page.
export default function ProjectShowcase() {
  return (
    <div className="show">
      <div className="show-cats">
        {groups.map((g, i) => {
          const items = projects.filter((p) => p.status === g.key);
          return (
            <Link key={g.key} href={`/projects?status=${g.key}`} className="hex show-hex" data-reveal="zoom" style={{ "--rd": `${i * 120}ms` }}>
              <img src={g.img} alt="" loading="lazy" />
              <span className="show-hex-in">
                <span className="cat-count">{String(items.length).padStart(2, "0")} projects</span>
                <strong>{g.label}</strong>
                <small className="show-names">{items.map((p) => p.name).join(" · ")}</small>
                <i aria-hidden>→</i>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

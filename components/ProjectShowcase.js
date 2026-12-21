"use client";
import Link from "next/link";
import { useState } from "react";
import { projects, cover } from "@/data/site";

const groups = [
  ["completed", "Completed"],
  ["ongoing", "Ongoing"],
  ["upcoming", "Upcoming"],
];
const statusLabel = { completed: "Completed", ongoing: "Ongoing", upcoming: "Coming soon" };

// Three categories first. Choosing one opens its project list,
// with a large photo of the project under the pointer.
export default function ProjectShowcase() {
  const [tab, setTab] = useState(null);
  const [active, setActive] = useState(null);
  const list = tab ? projects.filter((p) => p.status === tab) : [];
  const current = list.find((p) => p.slug === active) || list[0];

  function choose(k) {
    setTab(tab === k ? null : k);
    setActive(null);
  }

  return (
    <div className="show">
      <div className="show-cats" role="tablist">
        {groups.map(([k, label], gi) => {
          const items = projects.filter((p) => p.status === k);
          return (
            <button key={k} role="tab" aria-selected={tab === k} aria-expanded={tab === k} className={`hex show-hex${tab === k ? " on" : ""}`} onClick={() => choose(k)}>
              <img src={cover(items[0].slug)} alt="" loading="lazy" />
              <span className="show-hex-in">
                <span className="cat-count">{String(items.length).padStart(2, "0")} projects</span>
                <strong>{label}</strong>
                <i aria-hidden>{tab === k ? "−" : "+"}</i>
              </span>
            </button>
          );
        })}
      </div>

      {tab && (
        <div className="show-grid" key={tab}>
          <ol className="show-list">
            {list.map((p, n) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className={current && current.slug === p.slug ? "on" : ""}
                  onMouseEnter={() => setActive(p.slug)}
                  onFocus={() => setActive(p.slug)}
                >
                  <span className="show-num">{String(n + 1).padStart(2, "0")}</span>
                  <span className="show-name">
                    <img className="show-logo" src={`/images/projects/${p.slug}.png`} alt="" loading="lazy" />
                    <strong>{p.name}</strong>
                    <em>{p.tagline}</em>
                  </span>
                  <span className="show-meta">
                    <span>{p.location}</span>
                    <span className={`dot dot-${p.status}`}>{statusLabel[p.status]}</span>
                  </span>
                  <img className="show-thumb" src={cover(p.slug)} alt="" loading="lazy" />
                </Link>
              </li>
            ))}
            <li className="show-all"><Link href={`/projects?status=${tab}`} className="link-arrow">View {tab} projects</Link></li>
          </ol>

          <div className="show-stage" aria-hidden>
            {list.map((p) => (
              <figure key={p.slug} className={current && current.slug === p.slug ? "on" : ""}>
                <img src={cover(p.slug)} alt="" loading="lazy" />
              </figure>
            ))}
            {current && (
              <div className="show-caption" key={current.slug}>
                <span>{statusLabel[current.status]} · {current.highway} to the highway</span>
                <strong>{current.name}</strong>
                <small>{current.landmark}, {current.location}</small>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

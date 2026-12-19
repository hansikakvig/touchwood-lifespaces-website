"use client";
import Link from "next/link";
import { useState } from "react";
import { projects, cover } from "@/data/site";

const statusLabel = { completed: "Completed", ongoing: "Ongoing", upcoming: "Coming soon" };
const tabs = [
  ["all", "All"],
  ["completed", "Completed"],
  ["ongoing", "Ongoing"],
  ["upcoming", "Upcoming"],
];

// Interactive project index: a list of names on the left, and a large photo
// on the right that changes to the project under the pointer.
export default function ProjectShowcase() {
  const [tab, setTab] = useState("all");
  const list = projects.filter((p) => tab === "all" || p.status === tab);
  const [active, setActive] = useState(projects[0].slug);
  const current = list.find((p) => p.slug === active) || list[0];

  return (
    <div className="show">
      <div className="show-tabs" role="tablist">
        {tabs.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {l}
            <sup>{k === "all" ? projects.length : projects.filter((p) => p.status === k).length}</sup>
          </button>
        ))}
      </div>

      <div className="show-grid">
        <ol className="show-list">
          {list.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className={current && current.slug === p.slug ? "on" : ""}
                onMouseEnter={() => setActive(p.slug)}
                onFocus={() => setActive(p.slug)}
              >
                <span className="show-num">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
                <span className="show-name">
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
        </ol>

        <div className="show-stage" aria-hidden>
          {projects.map((p) => (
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
    </div>
  );
}

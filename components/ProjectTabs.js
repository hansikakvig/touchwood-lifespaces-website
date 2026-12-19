"use client";
import { useState } from "react";
import { projects } from "@/data/site";
import { ProjectCard } from "./ui";

const tabs = [
  ["ongoing", "Ongoing"],
  ["completed", "Completed"],
  ["upcoming", "Upcoming"],
];

export default function ProjectTabs() {
  const [tab, setTab] = useState("ongoing");
  const list = projects.filter((p) => p.status === tab);
  return (
    <>
      <div className="tabs" role="tablist">
        {tabs.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {l} <sup>{projects.filter((p) => p.status === k).length}</sup>
          </button>
        ))}
      </div>
      <div className="rail" key={tab}>
        {list.map((p, n) => (
          <div key={p.slug} className="rail-item fade-up" style={{ animationDelay: `${n * 90}ms` }}>
            <ProjectCard p={p} />
          </div>
        ))}
      </div>
    </>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, cover, hillnest, naturesyde } from "@/data/site";

const statusLabel = { completed: "Completed", ongoing: "Ongoing", upcoming: "Coming soon" };

// Land and villa projects only (no resort photos), with real facts from data/site.js.
const slides = [
  { href: "/naturesyde", img: "/images/photos/naturesyde/4.jpg", name: "Naturesyde", tag: "NA plots", place: "Raigadnagar, Nashik", line: "20 acres of NA plots beside a forest hill", facts: naturesyde.specs.slice(0, 3) },
  { href: "/hillnest", img: "/images/photos/hillnest/1.jpg", name: "Hillnest", tag: "Bliss 3.0", place: "Bhavali Dam Road, Igatpuri", line: "A private community of 18 resort villas", facts: hillnest.specs.slice(0, 3) },
  ...projects
    .filter((p) => p.status !== "completed")
    .map((p) => ({
      href: `/projects/${p.slug}`,
      img: cover(p.slug),
      logo: `/images/projects/${p.slug}.png`,
      name: p.name,
      tag: statusLabel[p.status],
      place: p.location,
      line: p.tagline,
      facts: [{ value: p.highway, label: "To the highway" }, { value: p.landmark, label: "Landmark" }],
    })),
];

// A wide photo carousel: the active slide sits large, the next one peeks in from the right.
// Slides move with a smooth transform, advance on their own, and can be swiped on phones.
export default function PhotoSlider() {
  const [i, setI] = useState(0);
  const n = slides.length;
  const paused = useRef(false);
  const touch = useRef(null);
  const go = (d) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    const t = setInterval(() => { if (!paused.current) setI((x) => (x + 1) % n); }, 6000);
    return () => clearInterval(t);
  }, [n]);

  const s = slides[i];
  return (
    <div
      className="ps"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="ps-info" key={i}>
        <span className="ps-tag">{s.tag} · {s.place}</span>
        <h3>{s.name}</h3>
        <p>{s.line}</p>
        <dl className="ps-facts">
          {s.facts.map((f) => <div key={f.label}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}
        </dl>
        <Link href={s.href} className="link-arrow">Explore {s.name}</Link>
      </div>

      <div className="ps-viewport">
        <div className="ps-track" style={{ transform: `translateX(calc(${i} * (-1 * (var(--ps-w) + var(--ps-gap)))))` }}>
          {slides.map((sl, k) => (
            <Link key={sl.name} href={sl.href} className={`ps-slide${k === i ? " on" : ""}`} tabIndex={k === i ? 0 : -1} aria-label={sl.name}>
              <img src={sl.img} alt={`${sl.name}, ${sl.place}`} loading="lazy" />
              <span className="ps-cap">
                {sl.logo ? <img src={sl.logo} alt="" className="ps-logo" /> : <strong>{sl.name}</strong>}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="ps-nav">
        <button type="button" onClick={() => go(-1)} aria-label="Previous">←</button>
        <span className="ps-count">{String(i + 1).padStart(2, "0")} <i /> {String(n).padStart(2, "0")}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next">→</button>
        <div className="ps-bar"><span style={{ width: `${((i + 1) / n) * 100}%` }} /></div>
      </div>
    </div>
  );
}

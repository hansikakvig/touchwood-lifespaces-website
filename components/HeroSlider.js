"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/site";

const DURATION = 7000;

// Full-screen hero: real project photos crossfade with a slow zoom.
// The project index at the bottom shows which project is on screen and lets visitors jump to it.
export default function HeroSlider() {
  const [i, setI] = useState(0);
  const n = heroSlides.length;
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % n), DURATION);
    return () => clearTimeout(t);
  }, [i, n]);

  return (
    <section className="xhero" data-hero>
      {heroSlides.map((s, k) => (
        <div key={s.src} className={`xhero-bg ${k === i ? "on" : ""}`} aria-hidden>
          <img src={s.src} alt="" fetchPriority={k === 0 ? "high" : "auto"} />
        </div>
      ))}
      <div className="xhero-shade" />

      <div className="container xhero-inner">
        <p className="xhero-kicker">Touchwood Lifespaces · Igatpuri &amp; Nashik</p>
        <h1>
          <span className="line"><span>Land and homes,</span></span>
          <span className="line"><em>thoughtful by nature.</em></span>
        </h1>
        <p className="xhero-text">
          Title-clear NA plots, resort plots and nature-inspired villas in the Sahyadris, two and a half hours from Mumbai.
        </p>
        <div className="xhero-cta">
          <Link href="/projects" className="btn btn-ivory">Explore projects</Link>
          <Link href="/contact" className="btn btn-glass">Enquire now</Link>
        </div>
      </div>

      <div className="container xhero-index" role="tablist" aria-label="Featured projects">
        {heroSlides.map((s, k) => (
          <button
            key={s.title}
            role="tab"
            aria-selected={k === i}
            className={k === i ? "on" : ""}
            onClick={() => setI(k)}
          >
            <span className="bar"><span style={{ animationDuration: `${DURATION}ms` }} /></span>
            <span className="idx">0{k + 1}</span>
            <strong>{s.title}</strong>
            <small>{s.place}</small>
          </button>
        ))}
      </div>

      <Link href={heroSlides[i].href} className="xhero-now" key={heroSlides[i].title}>
        <span>Now showing</span>
        {heroSlides[i].title} · {heroSlides[i].note} <i aria-hidden>↗</i>
      </Link>
    </section>
  );
}

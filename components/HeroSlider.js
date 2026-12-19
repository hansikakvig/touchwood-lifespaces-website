"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/site";

export default function HeroSlider() {
  const [i, setIdx] = useState(0);
  const [prev, setPrev] = useState(-1);
  const n = heroSlides.length;
  const setI = (k) => {
    setPrev(i);
    setIdx(k);
  };
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % n), 6500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, n]);
  const s = heroSlides[i];

  return (
    <section className="hero">
      <div className="hero-media">
        <div className="hero-layer" data-parallax="-0.35">
          {heroSlides.map((sl, k) => (
            <div key={sl.src} className={`hero-bg ${k === i ? "on" : k === prev ? "prev" : ""}`} style={{ backgroundImage: `url(${sl.src})` }} />
          ))}
        </div>
        <div className="hero-shade" />

        <div className="hero-dots" key={i}>
          {heroSlides.map((sl, k) => (
            <span key={sl.title} className={k === i ? "on" : ""}><i /></span>
          ))}
        </div>
        <div className="container hero-content">
          <p className="hero-kicker">Touchwood Lifespaces</p>
          <h1 aria-label="Peaceful living with healthy returns">
            {["Peaceful", "living", "with"].map((w, k) => (
              <span className="word" key={w}><span style={{ "--d": `${300 + k * 110}ms` }}>{w}</span></span>
            ))}
            <br />
            {["healthy", "returns"].map((w, k) => (
              <span className="word" key={w}><em style={{ "--d": `${640 + k * 110}ms` }}>{w}</em></span>
            ))}
          </h1>
          <p className="hero-text">Title-clear NA plots, resort plots and nature-inspired homes in Igatpuri and Nashik, near Mumbai.</p>
        </div>

        <div className="container hero-meta">
          <Link href={s.href} className="hero-place" key={s.title}>
            <span className="pin" aria-hidden>◉</span>
            <span><strong>{s.title}</strong> · {s.place}</span>
          </Link>
          <div className="hero-arrows">
            <span className="hero-count">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
            <button aria-label="Previous" data-magnetic onClick={() => setI((i - 1 + n) % n)}>←</button>
            <button aria-label="Next" data-magnetic onClick={() => setI((i + 1) % n)}>→</button>
          </div>
        </div>
      </div>

      <div className="container">
        <SearchBar />
      </div>
    </section>
  );
}

function SearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("all");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  function go(e) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (location !== "all") q.set("location", location);
    if (type !== "all") q.set("type", type);
    if (status !== "all") q.set("status", status);
    router.push(`/projects${q.toString() ? "?" + q : ""}`);
  }
  return (
    <form className="search" onSubmit={go} role="search">
      <label>
        <span>Location</span>
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="all">All locations</option>
          <option value="igatpuri">Igatpuri</option>
          <option value="nashik">Nashik</option>
        </select>
      </label>
      <label>
        <span>Property type</span>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All types</option>
          <option value="plots">NA plots</option>
          <option value="villas">Villas &amp; bungalows</option>
          <option value="resort">Resort stays</option>
        </select>
      </label>
      <label>
        <span>Status</span>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Any status</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
          <option value="upcoming">Upcoming</option>
        </select>
      </label>
      <button type="submit" className="btn btn-forest" data-magnetic>Find property</button>
    </form>
  );
}

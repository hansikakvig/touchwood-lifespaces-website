"use client";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/site";

// One large client quote at a time, fading to the next.
export default function QuoteSlider() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, n]);
  const t = testimonials[i];
  return (
    <div className="qs">
      <span className="qs-mark" aria-hidden>“</span>
      <blockquote key={i} className="qs-quote">
        <p>{t.quote}</p>
        <footer><strong>{t.name}</strong> · {t.role}</footer>
      </blockquote>
      <div className="qs-nav">
        <button aria-label="Previous quote" onClick={() => setI((i - 1 + n) % n)}>←</button>
        <span>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        <button aria-label="Next quote" onClick={() => setI((i + 1) % n)}>→</button>
      </div>
    </div>
  );
}

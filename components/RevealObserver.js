"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades / slides in every element marked data-reveal as it scrolls into view,
// and counts up every element marked data-count.
export default function RevealObserver() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.in), [data-count]:not(.counted)");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          if (el.hasAttribute("data-count")) countUp(el);
          el.classList.add("in");
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}

function countUp(el) {
  el.classList.add("counted");
  const raw = el.getAttribute("data-count");
  const m = raw.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const [, pre, num, post] = m;
  const target = parseFloat(num.replace(/,/g, ""));
  const decimals = (num.split(".")[1] || "").length;
  const start = performance.now();
  const dur = 1600;
  const step = (t) => {
    const p = Math.min((t - start) / dur, 1);
    const v = target * (1 - Math.pow(1 - p, 3));
    el.textContent = pre + v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + post;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = raw;
  };
  requestAnimationFrame(step);
}

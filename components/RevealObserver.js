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

    // Gentle parallax: images marked data-parallax drift a little as the page scrolls.
    const still = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px)").matches;
    const layers = still ? [] : Array.from(document.querySelectorAll("[data-parallax]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      layers.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const k = parseFloat(el.dataset.parallax) || 0.06;
        const y = (r.top + r.height / 2 - vh / 2) * -k;
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.12)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    if (layers.length) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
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

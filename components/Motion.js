"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  Site-wide motion, driven by one scroll loop:
  - top scroll-progress bar
  - [data-parallax="0.15"]   moves slower/faster than the page
  - [data-highlight]         words light up one by one while scrolling
  - [data-expand]            image grows from a framed card to full width
  - [data-hscroll]           pinned section that scrolls sideways
  - [data-magnetic]          buttons that lean towards the cursor
  - soft cursor ring on desktop
  All of it is skipped when the visitor prefers reduced motion.
*/
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vh = () => window.innerHeight;

    // split highlight text into words once
    document.querySelectorAll("[data-highlight]:not([data-split])").forEach((el) => {
      el.setAttribute("data-split", "");
      const walk = (node) => {
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach((w) => {
              if (!w.trim()) return frag.appendChild(document.createTextNode(w));
              const s = document.createElement("span");
              s.className = "hw";
              s.textContent = w;
              frag.appendChild(s);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1) walk(n);
        });
      };
      walk(el);
    });

    const bar = document.querySelector(".progress-bar");
    const parallax = [...document.querySelectorAll("[data-parallax]")];
    const highlights = [...document.querySelectorAll("[data-highlight]")].map((el) => ({ el, words: [...el.querySelectorAll(".hw")] }));
    const expands = [...document.querySelectorAll("[data-expand]")];
    const hscrolls = [...document.querySelectorAll("[data-hscroll]")].map((el) => ({
      el,
      track: el.querySelector(".hs-track"),
      fill: el.querySelector(".hs-progress i"),
    }));

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const h = vh();
      const max = document.documentElement.scrollHeight - h;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

      parallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > h + 200) return;
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const off = (r.top + r.height / 2 - h / 2) * -speed;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      });

      highlights.forEach(({ el, words }) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(Math.max((h * 0.85 - r.top) / (r.height + h * 0.35), 0), 1);
        const lit = Math.round(p * words.length);
        words.forEach((w, k) => w.classList.toggle("lit", k < lit));
      });

      expands.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(Math.max((h - r.top) / (h * 0.9), 0), 1);
        const inset = (1 - p) * 6;
        const radius = (1 - p) * 28;
        el.style.clipPath = `inset(${inset}% ${inset * 1.4}% round ${radius}px)`;
      });

      hscrolls.forEach(({ el, track, fill }) => {
        if (!track || window.innerWidth < 900) {
          if (track) track.style.transform = "";
          return;
        }
        const r = el.getBoundingClientRect();
        const dist = track.scrollWidth - window.innerWidth + 80;
        el.style.height = `${dist + h}px`;
        const p = Math.min(Math.max(-r.top / dist, 0), 1);
        track.style.transform = `translate3d(${(-p * dist).toFixed(1)}px, 0, 0)`;
        if (fill) fill.style.transform = `scaleX(${p})`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // magnetic buttons
    const mags = [...document.querySelectorAll("[data-magnetic]")];
    const mm = (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const yy = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.transform = `translate(${x}px, ${yy}px)`;
    };
    const ml = (e) => (e.currentTarget.style.transform = "");
    mags.forEach((el) => {
      el.addEventListener("mousemove", mm);
      el.addEventListener("mouseleave", ml);
    });

    // cursor ring (desktop pointers only)
    const ring = document.querySelector(".cursor-ring");
    let cx = 0, cy = 0, tx = 0, ty = 0, raf;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (ring) {
        const t = e.target.closest("a, button, select, summary, [data-magnetic]");
        ring.classList.toggle("big", !!t);
        ring.classList.add("on");
      }
    };
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (ring) ring.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    if (fine && ring) {
      window.addEventListener("mousemove", move);
      loop();
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      mags.forEach((el) => {
        el.removeEventListener("mousemove", mm);
        el.removeEventListener("mouseleave", ml);
      });
    };
  }, [path]);

  return (
    <>
      <div className="progress-bar" aria-hidden />
      <div className="cursor-ring" aria-hidden />
    </>
  );
}

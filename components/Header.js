"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { company, nav } from "@/data/site";

// Fixed header: transparent over the photo hero, solid ivory once you scroll
// (or on pages without a photo hero).
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
    setOverHero(!!document.querySelector("[data-hero]"));
  }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href) => (href === "/" ? path === "/" : path.startsWith(href.split("?")[0].split("#")[0]));
  const solid = scrolled || open || !overHero;

  return (
    <header className={`header ${solid ? "solid" : "clear"}${open ? " menu-open" : ""}`}>
      <div className="container header-row">
        <Link href="/" aria-label="Touchwood Lifespaces home" className="brand">
          <span className="brand-light"><Logo height={50} /></span>
          <span className="brand-dark"><Logo color height={50} /></span>
        </Link>

        <nav className={open ? "nav open" : "nav"} aria-label="Main">
          {nav.map((item, i) => (
            <div key={item.label} className="nav-item" style={{ "--i": i }}>
              <Link href={item.href} className={isActive(item.href) ? "active" : ""}>
                {item.label}
                {item.children && <span className="caret" aria-hidden>⌄</span>}
              </Link>
              {item.children && (
                <div className="dropdown">
                  {item.children.map((c) => (
                    <Link key={c.label} href={c.href}>{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="nav-mobile-contact">
            <a href={`tel:${company.phones[0].replace(/\s/g, "")}`}>{company.phones[0]}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <Link href="/contact" className="btn btn-forest">Enquire now</Link>
          </div>
        </nav>

        <div className="header-actions">
          <a href={`tel:${company.phones[0].replace(/\s/g, "")}`} className="call">{company.phones[0]}</a>
          <Link href="/contact" className="btn enquire">Enquire now</Link>
          <button className={open ? "menu-btn x" : "menu-btn"} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

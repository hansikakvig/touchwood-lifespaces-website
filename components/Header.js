"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { company, nav } from "@/data/site";

// Two-tier header: slim contact bar + white sticky menu bar.
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href) => (href === "/" ? path === "/" : path.startsWith(href.split("?")[0].split("#")[0]));

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="topbar">
        <div className="container topbar-row">
          <span>Title-clear NA plots &amp; resort homes · Igatpuri · Nashik</span>
          <div className="topbar-links">
            <a href={`tel:${company.phones[0].replace(/\s/g, "")}`}>{company.phones[0]}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.social.Instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={company.social.YouTube} target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
      </div>

      <div className="mainbar">
        <div className="container mainbar-row">
          <Link href="/" aria-label="Touchwood Lifespaces home" className="brand">
            <Logo color height={50} />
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
            </div>
          </nav>

          <div className="mainbar-actions">
            <a href={`tel:${company.phones[0].replace(/\s/g, "")}`} className="call">
              <span className="call-icon" aria-hidden>☏</span>
              <span className="call-text"><small>Call us</small>{company.phones[0]}</span>
            </a>
            <Link href="/contact" className="btn btn-forest enquire">Enquire now</Link>
            <button className={open ? "menu-btn x" : "menu-btn"} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import Logo from "./Logo";
import { company } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top" data-reveal>
        <h2>Ready to own a view<br />for a lifetime?</h2>
        <Link href="/contact" className="btn btn-olive">Book a site visit</Link>
      </div>
      <div className="container footer-grid">
        <div>
          <Logo height={56} />
          <p className="footer-promise">{company.promise}</p>
          <div className="social">
            {Object.entries(company.social).map(([k, v]) => (
              <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>
            ))}
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/about">About us</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/hillnest">Hillnest</Link>
          <Link href="/naturesyde">Naturesyde</Link>
          <Link href="/invest">Smart investment</Link>
          <Link href="/why-igatpuri">Why Igatpuri</Link>
          <Link href="/blog">Journal</Link>
          <Link href="/faq">FAQs</Link>
        </div>
        <div>
          <h4>Talk to us</h4>
          {company.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>
          ))}
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
        <div>
          <h4>Visit</h4>
          <p><strong>Corporate office</strong><br />{company.corporateOffice}</p>
          <p><strong>Site office</strong><br />{company.siteOffice}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Touchwood Lifespaces. All rights reserved.</span>
        <span>
          <Link href="/privacy-policy">Privacy policy</Link> · Designed by{" "}
          <a href="https://brandandbeeyond.com" target="_blank" rel="noreferrer">Brand and Beeyond</a>
        </span>
      </div>
    </footer>
  );
}

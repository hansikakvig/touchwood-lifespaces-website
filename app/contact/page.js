import ContactForm from "@/components/ContactForm";
import { PageHero, SectionHead } from "@/components/ui";
import { company } from "@/data/site";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let's walk the land <em>together</em></>} text="Book a site visit or ask us anything. We usually reply within a day." image="/images/photos/countrysyde/1.jpg" crumbs={[["Contact"]]} />
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow="Reach us" title="Talk to the team" />
            <ul className="list" data-reveal>
              {company.phones.map((p) => (
                <li key={p}><span className="muted">Phone</span><a href={`tel:${p.replace(/\s/g, "")}`}><strong>{p}</strong></a></li>
              ))}
              <li><span className="muted">Email</span><a href={`mailto:${company.email}`}><strong>{company.email}</strong></a></li>
            </ul>
            <div className="grid-2" style={{ marginTop: "3rem", gap: "2rem", alignItems: "start" }} data-reveal>
              <div><h4 style={{ color: "var(--green)" }}>Corporate office</h4><p className="muted">{company.corporateOffice}</p></div>
              <div><h4 style={{ color: "var(--green)" }}>Site office</h4><p className="muted">{company.siteOffice}</p></div>
            </div>
          </div>
          <div data-reveal="right"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}

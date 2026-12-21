import ContactForm from "@/components/ContactForm";
import Honeycomb from "@/components/Honeycomb";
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
            <Honeycomb cols={2} gap={3} items={[
              ...company.phones.map((p, i) => ({ top: "Call", title: p, href: `tel:${p.replace(/\s/g, "")}`, tone: i === 0 ? "olive" : "sand" })),
              { top: "Email", title: "Write to us", text: company.email, href: `mailto:${company.email}`, tone: "forest" },
              { top: "Corporate office", title: "Nashik", text: company.corporateOffice, tone: "sand" },
              { top: "Site office", title: "Igatpuri", text: company.siteOffice, tone: "forest" },
            ]} />
          </div>
          <div data-reveal="right"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}

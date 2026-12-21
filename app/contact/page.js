import ContactForm from "@/components/ContactForm";
import HexCards from "@/components/HexCards";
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
            <HexCards cols={1} className="hxc-list" items={[
              { badge: "☎", top: "Call us", title: company.phones.join("  ·  "), href: `tel:${company.phones[0].replace(/\s/g, "")}` },
              { badge: "@", top: "Write to us", title: company.email, href: `mailto:${company.email}` },
              { badge: "N", top: "Corporate office", title: "Nashik", text: company.corporateOffice },
              { badge: "I", top: "Site office", title: "Igatpuri", text: company.siteOffice },
            ]} />
          </div>
          <div data-reveal="right"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}

import { CTA, FaqList, PageHero } from "@/components/ui";
import { faqs } from "@/data/site";

export const metadata = { title: "FAQs" };

export default function Faq() {
  return (
    <>
      <PageHero eyebrow="FAQs" title={<>Questions buyers <em>ask us</em></>} text="Land rates, documents, locations and returns, answered simply." image="/images/photos/forestsyde/1.jpg" crumbs={[["FAQs"]]} />
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}><FaqList items={faqs} /></div>
      </section>
      <CTA />
    </>
  );
}

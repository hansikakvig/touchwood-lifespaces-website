import Honeycomb from "@/components/Honeycomb";
import { CTA, PageHero, SectionHead } from "@/components/ui";
import { igatpuri, attractions } from "@/data/site";

export const metadata = { title: "Why Igatpuri" };

export default function WhyIgatpuri() {
  return (
    <>
      <PageHero eyebrow="Why Igatpuri" title={igatpuri.headline} text={igatpuri.intro} image="/images/photos/valleysyde/1.jpg" crumbs={[["Why Igatpuri"]]} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Connectivity" title={<>Between two cities, <em>above the clouds</em></>} />
          <Honeycomb cols={4} className="hc-narrow" items={igatpuri.connectivity.map((c, i) => ({ value: c.value, label: `to ${c.place}`, tone: i % 2 ? "forest" : "sand" }))} />
        </div>
      </section>
      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="Around you" title="Nature, faith and everyday comfort" />
          <Honeycomb cols={5} items={attractions.map((a) => ({ img: a.img, alt: a.name, label: a.name, top: a.type }))} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Honeycomb cols={4} items={igatpuri.groups.map((g, i) => ({ top: `0${i + 1}`, title: g.title, list: g.items, tone: i % 2 ? "forest" : "sand" }))} />
        </div>
      </section>
      <CTA image="/images/photos/brooksyde/1.jpg" />
    </>
  );
}

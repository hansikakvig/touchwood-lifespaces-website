import Honeycomb from "@/components/Honeycomb";
import { CTA, Gallery, PageHero, SectionHead, Stat } from "@/components/ui";
import { naturesyde } from "@/data/site";

export const metadata = { title: "Naturesyde · NA plots near Nashik" };

export default function Naturesyde() {
  return (
    <>
      <PageHero eyebrow={naturesyde.sub} title={<>Naturesyde, <em>20 acres</em> of open sky</>} text={naturesyde.intro} image="/images/photos/naturesyde/1.jpg" crumbs={[["Naturesyde"]]} />
      <section className="section">
        <div className="container">
          <Honeycomb cols={4} className="hc-narrow" items={naturesyde.specs.map((s, i) => ({ value: s.value, label: s.label, tone: i % 2 ? "forest" : "sand" }))} />
        </div>
      </section>
      <section className="section white">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow="Specifications" title={<>Ready land, <em>ready water</em></>} />
            <Honeycomb cols={3} items={naturesyde.amenities.map((a, i) => ({ top: String(i + 1).padStart(2, "0"), title: a, tone: i % 2 ? "forest" : "sand" }))} />
          </div>
          <div>
            <SectionHead eyebrow="Nearby" title="Raigadnagar, near Vilholi" />
            <Honeycomb cols={2} gap={3} items={[
              { img: "/images/photos/naturesyde/2.jpg", alt: "Naturesyde", label: "Naturesyde" },
              ...naturesyde.nearby.map((n, i) => ({ top: "Nearby", title: n, tone: i % 2 ? "forest" : "olive" })),
              { img: "/images/photos/naturesyde/3.jpg", alt: "Naturesyde views" },
            ]} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Gallery" title="The land today" />
          <Gallery slug="naturesyde" name="Naturesyde" />
        </div>
      </section>
      <section className="section dark">
        <div className="container">
          <SectionHead light eyebrow="Ideal for" title="Who Naturesyde is for" />
          <Honeycomb cols={6} items={naturesyde.idealFor.map((t, n) => ({ top: `0${n + 1}`, title: t, tone: n % 2 ? "olive" : "forest" }))} />
        </div>
      </section>
      <CTA title="See Naturesyde in person" image="/images/photos/naturesyde/2.jpg" />
    </>
  );
}

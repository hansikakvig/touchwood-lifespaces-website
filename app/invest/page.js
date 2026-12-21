import Link from "next/link";
import Honeycomb from "@/components/Honeycomb";
import { CTA, PageHero, SectionHead } from "@/components/ui";
import { invest } from "@/data/site";

export const metadata = { title: "Smart investment · NA plots in Nashik and near Mumbai" };

function Block({ id, data, image, image2, flip, white }) {
  return (
    <section className={white ? "section white" : "section"} id={id}>
      <div className="container grid-2">
        <div style={{ order: flip ? 2 : 1 }}>
          <SectionHead eyebrow="Smart investment" title={data.title} text={data.text} />
          <ul className="checks" style={{ gridTemplateColumns: "1fr" }} data-reveal>{data.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div style={{ order: flip ? 1 : 2 }}>
          <Honeycomb cols={2} gap={3} className="hc-media" items={[
            { img: image, alt: data.title },
            { title: data.points[0], tone: "olive" },
            { title: data.points[1], tone: "forest" },
            { img: image2, alt: data.title },
          ]} />
        </div>
      </div>
    </section>
  );
}

export default function Invest() {
  return (
    <>
      <PageHero eyebrow="Smart investment" title={<>Land that <em>grows</em> with you</>} text="NA plots and resort homes in Nashik and Igatpuri: a retreat for you, and a steady asset for your family." image="/images/photos/greensyde/1.jpg" crumbs={[["Invest"]]} />
      <Block id="nashik" data={invest.nashik} image="/images/photos/naturesyde/3.jpg" image2="/images/photos/greensyde/4.jpg" />
      <Block id="mumbai" data={invest.mumbai} image="/images/photos/hillsyde/2.jpg" image2="/images/photos/valleysyde/1.jpg" flip white />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why land" title={<>Why NA plots <em>make sense</em></>} />
          <Honeycomb cols={4} items={invest.reasons.map((r, i) => ({ top: `0${i + 1}`, title: r.title, text: r.text, tone: i % 2 ? "forest" : "sand" }))} />
          <p style={{ marginTop: "2.5rem" }}><Link href="/naturesyde" className="link-arrow">See Naturesyde, our 20-acre layout near Nashik</Link></p>
        </div>
      </section>
      <CTA />
    </>
  );
}

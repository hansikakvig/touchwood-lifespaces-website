import Link from "next/link";
import { CTA, PageHero, SectionHead } from "@/components/ui";
import { invest } from "@/data/site";

export const metadata = { title: "Smart investment · NA plots in Nashik and near Mumbai" };

function Block({ id, data, image, flip, white }) {
  return (
    <section className={white ? "section white" : "section"} id={id}>
      <div className="container grid-2">
        <div style={{ order: flip ? 2 : 1 }}>
          <SectionHead eyebrow="Smart investment" title={data.title} text={data.text} />
          <ul className="checks" style={{ gridTemplateColumns: "1fr" }} data-reveal>{data.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="img-reveal" data-reveal style={{ order: flip ? 1 : 2, aspectRatio: "4/3.2" }}>
          <img src={image} alt={data.title} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export default function Invest() {
  return (
    <>
      <PageHero eyebrow="Smart investment" title={<>Land that <em>grows</em> with you</>} text="NA plots and resort homes in Nashik and Igatpuri: a retreat for you, and a steady asset for your family." image="/images/photos/greensyde/1.jpg" crumbs={[["Invest"]]} />
      <Block id="nashik" data={invest.nashik} image="/images/photos/naturesyde/3.jpg" />
      <Block id="mumbai" data={invest.mumbai} image="/images/photos/mountainsyde/1.jpg" flip white />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why land" title={<>Why NA plots <em>make sense</em></>} />
          <div className="grid-4">
            {invest.reasons.map((r, i) => (
              <div className="feature" key={r.title} data-reveal style={{ "--rd": `${i * 80}ms` }}>
                <span className="num">0{i + 1}</span><h3>{r.title}</h3><p>{r.text}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "2.5rem" }}><Link href="/naturesyde" className="link-arrow">See Naturesyde, our 20-acre layout near Nashik</Link></p>
        </div>
      </section>
      <CTA />
    </>
  );
}

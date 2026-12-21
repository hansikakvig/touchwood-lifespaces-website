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
          <div className="dist" style={{ marginTop: 0 }}>
            {igatpuri.connectivity.map((c, i) => (
              <div key={c.place} data-reveal style={{ "--rd": `${i * 80}ms` }}><strong>{c.value}</strong><span>to {c.place}</span></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="Around you" title="Nature, faith and everyday comfort" />
          <div className="mosaic">
            {attractions.map((a, i) => (
              <figure key={a.name} data-reveal style={{ "--rd": `${(i % 4) * 70}ms` }}>
                <img src={a.img} alt={a.name} loading="lazy" />
                <figcaption><small>{a.type}</small>{a.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid-4">
          {igatpuri.groups.map((g, i) => (
            <div className="feature" key={g.title} data-reveal style={{ "--rd": `${i * 80}ms` }}>
              <span className="num">0{i + 1}</span>
              <h3>{g.title}</h3>
              <ul className="list" style={{ marginTop: "1rem" }}>
                {g.items.map((it) => <li key={it} style={{ fontSize: ".9rem" }}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <CTA image="/images/photos/brooksyde/1.jpg" />
    </>
  );
}

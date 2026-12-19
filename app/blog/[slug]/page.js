import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/ui";
import { posts } from "@/data/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : { title: "Journal" };
}

// Groups the article's blocks: list items into one list, back-to-back images into one gallery row.
function group(body) {
  const out = [];
  for (const b of body) {
    const last = out[out.length - 1];
    if (b.li !== undefined) {
      if (last && last.type === "ul") last.items.push(b.li);
      else out.push({ type: "ul", items: [b.li] });
    } else if (b.img) {
      if (last && last.type === "imgs") last.items.push(b);
      else out.push({ type: "imgs", items: [b] });
    } else {
      const [type, text] = Object.entries(b)[0];
      out.push({ type, text });
    }
  }
  return out;
}

export default async function Post({ params }) {
  const { slug } = await params;
  const idx = posts.findIndex((x) => x.slug === slug);
  const p = posts[idx];
  if (!p) notFound();
  const blocks = group(p.body);
  const next = posts[(idx + 1) % posts.length];
  const related = posts.filter((x) => x.slug !== p.slug && x.tag === p.tag).slice(0, 3);
  const more = related.length ? related : posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="ah" data-hero>
        <div className="ph-bg"><img src={p.image} alt="" /></div>
        <div className="xhero-shade" />
        <div className="container ah-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blog">Journal</Link> / {p.tag}
          </nav>
          <p className="xhero-kicker">{p.tag} · {p.read} min read</p>
          <h1 className="fade-up">{p.title}</h1>
        </div>
      </section>

      <section className="section art">
        <div className="container art-grid">
          <article className="art-body">
            {blocks.map((b, i) => {
              if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "h3") return <h3 key={i}>{b.text}</h3>;
              if (b.type === "ul") return <ul key={i}>{b.items.map((t, k) => <li key={k}>{t}</li>)}</ul>;
              if (b.type === "imgs")
                return (
                  <div key={i} className={`art-imgs n${Math.min(b.items.length, 3)}`}>
                    {b.items.map((im, k) => <figure key={k}><img src={im.img} alt={im.alt || p.title} loading="lazy" /></figure>)}
                  </div>
                );
              return <p key={i} className={i === 0 ? "art-first" : undefined}>{b.text}</p>;
            })}
            <div className="art-end">
              <Link href="/blog" className="link-arrow">Back to the journal</Link>
            </div>
          </article>

          <aside className="art-side">
            <div className="art-card">
              <p className="eyebrow">Plan a visit</p>
              <h3>See the land for yourself</h3>
              <p className="muted">Book a site visit to Igatpuri or Nashik. We&rsquo;ll walk you through the plots, the views and the paperwork.</p>
              <Link href="/contact" className="btn btn-forest">Enquire now</Link>
              <a href="tel:+917030060922" className="art-call">+91 7030060922</a>
            </div>
            <div className="art-more">
              <p className="eyebrow">Read next</p>
              {more.map((m) => (
                <Link key={m.slug} href={`/blog/${m.slug}`}>
                  <img src={m.image} alt="" loading="lazy" />
                  <span>{m.title}</span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <Link href={`/blog/${next.slug}`} className="pnext">
        <img src={next.image} alt="" loading="lazy" />
        <div className="container pnext-inner">
          <span>Next article</span>
          <strong className="pnext-sm">{next.title} <i aria-hidden>→</i></strong>
        </div>
      </Link>
      <CTA />
    </>
  );
}

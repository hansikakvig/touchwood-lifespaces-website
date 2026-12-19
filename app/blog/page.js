import Link from "next/link";
import { CTA, PageHero } from "@/components/ui";
import { posts } from "@/data/site";
import { postImage } from "@/data/images";

export const metadata = { title: "Journal" };

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Journal" title={<>Notes on land, living and <em>investing</em></>} text="Guides and stories on NA plots, Igatpuri, Nashik and nature-led homes." image="/images/photos/lakesyde/1.jpg" crumbs={[["Journal"]]} />
      <section className="section">
        <div className="container grid-3">
          {posts.map((p, i) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="post" data-reveal style={{ "--rd": `${(i % 3) * 80}ms` }}>
              <div className="post-img"><img src={postImage(p)} alt="" loading="lazy" /></div>
              <div className="post-body">
                <span className="post-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p className="muted" style={{ fontSize: ".92rem" }}>{p.excerpt}</p>
                <span className="link-arrow" style={{ alignSelf: "flex-start", marginTop: "auto" }}>Read</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, PageHero } from "@/components/ui";
import { posts } from "@/data/site";
import { postImage } from "@/data/images";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return { title: p ? p.title : "Journal" };
}

// Article bodies: add body: ["paragraph", ...] to a post in data/site.js.
export default async function Post({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero eyebrow={p.tag} title={p.title} image={postImage(p)} crumbs={[["Journal", "/blog"], [p.tag]]} />
      <section className="section white">
        <div className="container prose">
          <p className="lead" style={{ marginBottom: "2rem", fontSize: "1.3rem" }}>{p.excerpt}</p>
          {(p.body || []).map((para, i) => <p key={i}>{para}</p>)}
          <p><Link href="/blog" className="link-arrow">Back to the journal</Link></p>
        </div>
      </section>
      <CTA />
    </>
  );
}

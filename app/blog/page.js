import { CTA, PageHero } from "@/components/ui";
import BlogList from "@/components/BlogList";
import { posts } from "@/data/site";

export const metadata = { title: "Journal" };

export default function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title={<>Notes on land, living and <em>investing</em></>}
        text={`${posts.length} articles on NA plots, Igatpuri, Nashik, Hillnest and nature-led homes.`}
        image="/images/photos/lakesyde/1.jpg"
        crumbs={[["Journal"]]}
      />
      <section className="section bl">
        <div className="container">
          <BlogList posts={posts.map(({ body, ...p }) => p)} />
        </div>
      </section>
      <CTA />
    </>
  );
}

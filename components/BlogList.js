"use client";
import Link from "next/link";
import { useState } from "react";

// Journal index: a featured article, topic filters, then an editorial grid.
export default function BlogList({ posts }) {
  const tags = ["All", ...Array.from(new Set(posts.map((p) => p.tag)))];
  const [tag, setTag] = useState("All");
  const list = posts.filter((p) => tag === "All" || p.tag === tag);
  const [feature, ...rest] = list;
  return (
    <>
      <div className="bl-tabs" role="tablist">
        {tags.map((t) => (
          <button key={t} role="tab" aria-selected={tag === t} className={tag === t ? "on" : ""} onClick={() => setTag(t)}>
            {t}
            <sup>{t === "All" ? posts.length : posts.filter((p) => p.tag === t).length}</sup>
          </button>
        ))}
      </div>

      {feature && (
        <Link href={`/blog/${feature.slug}`} className="bl-feature" key={feature.slug}>
          <div className="zoom"><img src={feature.image} alt="" /></div>
          <div className="bl-feature-text">
            <span className="post-tag">{feature.tag} · {feature.read} min read</span>
            <h2>{feature.title}</h2>
            <p className="muted">{feature.excerpt}</p>
            <span className="btn btn-line btn-sm read-more">Read more</span>
          </div>
        </Link>
      )}

      <div className="bl-grid" key={tag}>
        {rest.map((p, i) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="bl-item" style={{ "--rd": `${(i % 3) * 70}ms` }}>
            <div className="zoom"><img src={p.image} alt="" loading="lazy" /></div>
            <span className="post-tag">{p.tag} · {p.read} min read</span>
            <h3>{p.title}</h3>
            <p>{p.excerpt}</p>
            <span className="btn btn-line btn-sm read-more">Read more</span>
          </Link>
        ))}
      </div>
    </>
  );
}

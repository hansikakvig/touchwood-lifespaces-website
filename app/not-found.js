import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: "12rem", textAlign: "center" }}>
      <div className="container">
        <h1>Lost in the <em>hills</em></h1>
        <p className="lead" style={{ margin: "1rem auto 2rem" }}>This page doesn't exist.</p>
        <Link href="/" className="btn btn-forest">Back home</Link>
      </div>
    </section>
  );
}

import { company } from "@/data/site";

export const metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <section className="section white" style={{ paddingTop: "11rem", background: "var(--white)" }}>
      <div className="container prose">
        <h1 style={{ fontSize: "3.4rem", marginBottom: "2rem" }}>Privacy policy</h1>
        <p>Touchwood Lifespaces respects your privacy. When you send an enquiry, we use your name, phone number and email only to respond to you about our projects.</p>
        <p>We do not sell or share your details with third parties, except service providers who help us run this website and respond to you.</p>
        <p>This website may use cookies and analytics to understand how visitors use it.</p>
        <p>To update or delete your details, write to {company.email}.</p>
      </div>
    </section>
  );
}

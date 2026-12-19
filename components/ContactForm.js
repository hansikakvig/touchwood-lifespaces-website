"use client";
import { useState } from "react";
import { company, projects } from "@/data/site";

// Opens the visitor's email app with the enquiry filled in.
// Swap handleSubmit for a CRM / API call when ready.
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nInterested in: ${d.project}\n\n${d.message}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent("Enquiry: " + d.project)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>Full name<input name="name" required /></label>
      <div className="form-row">
        <label>Phone<input name="phone" type="tel" required /></label>
        <label>Email<input name="email" type="email" /></label>
      </div>
      <label>
        Interested in
        <select name="project" defaultValue="Hillnest">
          <option>Hillnest</option>
          <option>Naturesyde</option>
          {projects.filter((p) => p.status !== "completed").map((p) => (
            <option key={p.slug}>{p.name}</option>
          ))}
          <option>General enquiry</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={4} placeholder="Tell us what you are looking for" /></label>
      <button className="btn btn-forest" type="submit">Send enquiry</button>
      {sent && <p className="small">Thank you. Your email app should open with the enquiry ready to send.</p>}
    </form>
  );
}

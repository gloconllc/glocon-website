"use client";

import { useState } from "react";
import { contacts } from "@/lib/content";

const topics = [
  "Business intelligence and analytics",
  "Data architecture and governance",
  "AI strategy and enablement",
  "Cybersecurity and risk",
  "IT strategy and delivery",
  "Destination and tourism intelligence",
  "Not sure yet",
];

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", org: "", topic: topics[0], message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Website inquiry: ${f.topic}`;
    const body = `Name: ${f.name}\nEmail: ${f.email}\nOrganization: ${f.org}\nTopic: ${f.topic}\n\n${f.message}`;
    window.location.href = `mailto:${contacts[0].email}?cc=${contacts[1].email}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 20 }}>
      <div className="field"><label htmlFor="cf-name">Name</label><input id="cf-name" required value={f.name} onChange={set("name")} autoComplete="name" /></div>
      <div className="field"><label htmlFor="cf-email">Email</label><input id="cf-email" type="email" required value={f.email} onChange={set("email")} autoComplete="email" /></div>
      <div className="field"><label htmlFor="cf-org">Organization</label><input id="cf-org" value={f.org} onChange={set("org")} autoComplete="organization" /></div>
      <div className="field">
        <label htmlFor="cf-topic">Topic</label>
        <select id="cf-topic" value={f.topic} onChange={set("topic")}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div className="field"><label htmlFor="cf-msg">What decision does your data need to support?</label><textarea id="cf-msg" required value={f.message} onChange={set("message")} /></div>
      <div><button type="submit" className="btn btn-primary" style={{ cursor: "pointer" }}>Prepare email</button></div>
      <p className="t-small">This opens your email app with your message ready to send to both founders.</p>
    </form>
  );
}

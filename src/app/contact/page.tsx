import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import { contacts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact GloCon Solutions",
  description: "Call or email the GloCon Solutions founders directly, or send a note. Projects of every size are welcome.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation"
        lead="Big project or small, tell us the decision your data needs to support. You will hear back from a founder."
      />
      <section className="band">
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            {contacts.map((c) => (
              <div key={c.email} className="card" style={{ display: "grid", gap: 4 }}>
                <p className="t-title">{c.name}</p>
                <p className="t-label">{c.role}</p>
                <a href={c.phoneHref} style={{ marginTop: 8 }}>{c.phone}</a>
                <a href={`mailto:${c.email}`} style={{ overflowWrap: "anywhere" }}>{c.email}</a>
                <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">{c.name} on LinkedIn</a>
              </div>
            ))}
          </div>
          <div className="plate">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { contacts } from "@/lib/content";
import { consulting } from "@/lib/consulting";

const links = [
  { href: "/services", label: "Services" },
  { href: "/who-we-help", label: "Who we help" },
  { href: "/destinations", label: "Destinations and venues" },
  { href: "/d3-visualization", label: "Data lab" },
  { href: "/experience", label: "Leadership" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/capabilities", label: "Capability statement (PDF)" },
  { href: "/ai-readiness", label: "AI readiness self-check" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="dark" style={{ borderTop: "1px solid var(--graphite)" }}>
      <div className="wrap" style={{ padding: "64px 32px 32px" }}>
        <div className="grid-4" style={{ alignItems: "start" }}>
          <div style={{ display: "grid", gap: 12 }}>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22 }}>GloCon Solutions</p>
            <p className="muted" style={{ maxWidth: 320 }}>AI, business intelligence, data, cybersecurity, and technology consulting, for organizations of every size.</p>
            <p className="t-label">Minority-owned · Saint Louis, Missouri and Laguna Beach, California</p>
          </div>
          <nav aria-label="Footer" style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <p className="t-label">Explore</p>
            {links.map((l) => (
              <Link key={l.href} href={l.href} style={{ textDecoration: "none" }}>
                {l.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Consulting" style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <p className="t-label">Consulting</p>
            {consulting.map((c) => (
              <Link key={c.slug} href={`/consulting/${c.slug}`} style={{ textDecoration: "none" }}>{c.search.charAt(0).toUpperCase() + c.search.slice(1)}</Link>
            ))}
          </nav>
          <div style={{ display: "grid", gap: 16 }}>
            <p className="t-label">Contact</p>
            {contacts.map((c) => (
              <div key={c.email} style={{ display: "grid", gap: 2 }}>
                <span style={{ fontWeight: 600 }}>{c.name}</span>
                <a href={c.phoneHref} style={{ textDecoration: "none" }}>{c.phone}</a>
                <a href={`mailto:${c.email}`} style={{ textDecoration: "none", overflowWrap: "anywhere" }}>{c.email}</a>
                <a href={c.linkedin} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>LinkedIn</a>
              </div>
            ))}
          </div>
        </div>
        <hr className="rule" style={{ margin: "48px 0 24px" }} />
        <p className="t-small">© {new Date().getFullYear()} GloCon Solutions, LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}

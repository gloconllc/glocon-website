"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/who-we-help", label: "Who we help" },
  { href: "/d3-visualization", label: "Data lab" },
  { href: "/experience", label: "Leadership" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="dark" style={{ position: "sticky", top: 0, zIndex: 50, borderBottom: "1px solid var(--graphite)" }}>
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 72, gap: 24 }}>
        <Link href="/" onClick={() => setOpen(false)} style={{ color: "var(--paper)", textDecoration: "none", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, letterSpacing: "-0.01em" }}>
          GloCon Solutions
        </Link>

        <nav aria-label="Main" className="hidden md:flex" style={{ alignItems: "center", gap: 28 }}>
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                style={{
                  color: active ? "var(--paper)" : "var(--mist)",
                  textDecoration: "none",
                  fontSize: 15,
                  paddingBottom: 4,
                  borderBottom: active ? "2px solid var(--signal)" : "2px solid transparent",
                }}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn btn-primary" style={{ minHeight: 40, padding: "8px 20px", fontSize: 15 }}>
            Start a conversation
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          style={{ background: "transparent", color: "var(--paper)", border: "1px solid var(--line-strong)", borderRadius: "var(--radius-pill)", padding: "8px 16px", font: "600 15px var(--font-text)", minHeight: 44 }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="md:hidden" style={{ borderTop: "1px solid var(--graphite)" }}>
          <div className="wrap" style={{ display: "grid", gap: 4, padding: "16px 16px 24px" }}>
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === l.href ? "page" : undefined}
                style={{ color: pathname === l.href ? "var(--signal)" : "var(--paper)", textDecoration: "none", padding: "12px 0", fontSize: 18 }}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary" style={{ marginTop: 12 }}>
              Start a conversation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

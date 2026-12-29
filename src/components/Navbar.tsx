"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { capabilities } from "@/lib/content";
import { consultingFor } from "@/lib/consulting";

const links = [
  { href: "/deliverables", label: "Deliverables" },
  { href: "/who-we-help", label: "Who we help" },
  { href: "/d3-visualization", label: "Data lab" },
  { href: "/insights", label: "Insights" },
  { href: "/experience", label: "Leadership" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = () => { setOpen(false); setMega(false); };

  return (
    <header className={`site-header dark${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap header-row">
        <Link href="/" className="wordmark" onClick={close}>GloCon<span> Solutions</span></Link>

        <nav aria-label="Main" className="desk-nav">
          <div className="mega-wrap" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
            <button type="button" className={`nav-link${pathname.startsWith("/services") ? " active" : ""}`} aria-expanded={mega} aria-controls="mega" onClick={() => setMega(!mega)}>
              Services <span className={`caret${mega ? " up" : ""}`} aria-hidden="true" />
            </button>
            <div id="mega" className={`mega${mega ? " show" : ""}`}>
              <div className="mega-grid">
                {capabilities.map((c) => (
                  <Link key={c.slug} href={consultingFor(c.slug) ? `/consulting/${consultingFor(c.slug)!.slug}` : `/services#${c.slug}`} className="mega-item" onClick={close}>
                    <span className="t-title">{c.title}</span>
                    <span className="muted">{c.deliverables[0]}</span>
                  </Link>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}><Link href="/consulting" className="mega-all" onClick={close}>Find the consultant you need</Link><Link href="/consulting/vendor-selection-consultant" className="mega-all" onClick={close}>Vendor selection and negotiation</Link><Link href="/services" className="mega-all" onClick={close}>All services</Link></div>
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`nav-link${pathname === l.href ? " active" : ""}`} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary btn-sm">Start a conversation</Link>
        </nav>

        <button type="button" className={`burger${open ? " x" : ""}`} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" className={`mobile-nav${open ? " show" : ""}`} aria-hidden={!open}>
        <div className="wrap mobile-inner">
          {[{ href: "/services", label: "Services" }, { href: "/consulting", label: "Consulting" }, ...links].map((l, i) => (
            <Link key={l.href} href={l.href} onClick={close} tabIndex={open ? 0 : -1} className="mobile-link" style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" onClick={close} tabIndex={open ? 0 : -1} className="btn btn-primary" style={{ marginTop: 24 }}>Start a conversation</Link>
        </div>
      </nav>
    </header>
  );
}

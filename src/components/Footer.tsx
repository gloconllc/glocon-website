import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a1f44] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              GloCon<span className="text-[#f59e0b]"> Solutions</span>
            </h3>
            <p className="text-sm leading-relaxed">
              A certified minority-owned business delivering expertise in
              technology, data analytics, AI, and cybersecurity.
            </p>
            <p className="mt-3 text-xs text-gray-500">
              Federal Contract Ready &bull; Certified Minority-Owned Business
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              {[
                { href: "/about", label: "About Us" },
                { href: "/who-we-help", label: "Who We Help" },
                { href: "/services", label: "Services" },
                { href: "/experience", label: "Experience" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#f59e0b] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide">John Picou, Co-Founder</p>
                <a href="tel:9493091826" className="hover:text-[#f59e0b] transition-colors block">
                  949-309-1826
                </a>
                <a
                  href="mailto:John.Picou@gloconsolutions.com"
                  className="hover:text-[#f59e0b] transition-colors block break-all"
                >
                  John.Picou@gloconsolutions.com
                </a>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide">Michael Stewart, Co-Founder</p>
                <a href="tel:3145145133" className="hover:text-[#f59e0b] transition-colors block">
                  314-514-5133
                </a>
                <a
                  href="mailto:Michael.stewart@gloconsolutions.com"
                  className="hover:text-[#f59e0b] transition-colors block break-all"
                >
                  Michael.stewart@gloconsolutions.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-900 mt-8 pt-6 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} GloCon Solutions LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

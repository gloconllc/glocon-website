import Link from "next/link";

const values = [
  {
    title: "Excellence",
    description:
      "We hold ourselves to the highest standards in every engagement, delivering solutions that exceed expectations.",
  },
  {
    title: "Innovation",
    description:
      "We continuously explore emerging technologies to bring forward-thinking solutions to our clients.",
  },
  {
    title: "Integrity",
    description:
      "Transparent communication and ethical business practices are the foundation of every client relationship.",
  },
  {
    title: "Partnership",
    description:
      "We build lasting relationships, becoming a trusted extension of your team — not just a vendor.",
  },
];

const credentials = [
  "Certified Minority-Owned Business",
  "Federal Contract Ready",
  "AWS Certified Solutions Architect",
  "Microsoft Azure Fundamentals",
  "CompTIA Security+",
  "Certified ScrumMaster (CSM)",
  "Certified Third Party Risk Professional (CTPRP)",
];

export default function About() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-[#0a1f44] to-[#1a3a6b] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Learn about GloCon Solutions — who we are, what we stand for, and
            why organizations trust us with their most critical technology needs.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#0a1f44] mb-6">
                Our Mission
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                At GloCon Solutions, we believe technology should{" "}
                <strong>connect, empower, and protect</strong> organizations
                across every industry. Our mission is to deliver tailored
                technology solutions that create lasting value and operational
                excellence.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded by two seasoned professionals with deep roots in
                analytics, cybersecurity, and IT strategy, GloCon Solutions
                combines decades of experience with a passion for innovation. We
                work alongside our clients — from small startups to federal
                agencies — to understand their unique challenges and build
                solutions that truly fit.
              </p>
              <p className="text-gray-600 leading-relaxed">
                As a certified minority-owned business, we are proud to bring
                diverse perspectives and a commitment to equity to every
                engagement. We are not just a technology vendor — we are a
                strategic partner invested in your success.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-[#0a1f44] mb-6">
                Credentials & Certifications
              </h3>
              <ul className="space-y-3">
                {credentials.map((cred) => (
                  <li key={cred} className="flex items-start gap-3">
                    <span className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-gray-700">{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0a1f44]">Our Values</h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              These principles guide everything we do — from how we build
              solutions to how we show up for our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-1 bg-amber-500 rounded mb-4" />
                <h3 className="text-lg font-bold text-[#0a1f44] mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NAICS / Federal */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0a1f44] to-[#1a3a6b] rounded-2xl p-10 text-white">
            <h2 className="text-2xl font-bold mb-2">Federal Contract Ready</h2>
            <p className="text-gray-300 mb-8 max-w-2xl">
              GloCon Solutions is positioned to support government procurement
              across multiple NAICS code areas, making it easy to engage us
              through existing contracting vehicles.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {[
                "Custom programming and systems design",
                "Computer facilities management",
                "Administrative and management consulting",
                "Data processing and hosting",
                "IT training and professional development",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">▸</span>
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-amber-500 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0a1f44] mb-4">
            Partner With Us
          </h2>
          <p className="text-[#0a1f44]/80 mb-8">
            Ready to explore how GloCon Solutions can serve your organization?
          </p>
          <Link
            href="/contact"
            className="bg-[#0a1f44] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d2a5c] transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}

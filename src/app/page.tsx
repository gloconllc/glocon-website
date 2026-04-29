import Link from "next/link";

const services = [
  {
    icon: "🖥️",
    title: "IT Management & Support",
    description:
      "Reliable, secure infrastructure that keeps your organization running. From network management to help desk support.",
  },
  {
    icon: "📊",
    title: "Data Analytics",
    description:
      "Convert your data into actionable insights that drive informed decisions and accelerate organizational growth.",
  },
  {
    icon: "🤖",
    title: "AI Technology & Bots",
    description:
      "Intelligent automation through custom AI models, chatbots, and workflow-specific solutions tailored to your needs.",
  },
  {
    icon: "🌐",
    title: "Web Design & Development",
    description:
      "Modern digital experiences optimized for clarity, performance, and usability across all devices.",
  },
  {
    icon: "🔒",
    title: "Cybersecurity",
    description:
      "Comprehensive security strategies to protect your organization from evolving threats and ensure compliance.",
  },
  {
    icon: "📦",
    title: "Procurement & Vendor Management",
    description:
      "Identify and secure optimal hardware, software, and service solutions through expert vendor negotiation.",
  },
];

const industries = [
  "Government & Public Sector",
  "Healthcare",
  "Education",
  "Nonprofit Organizations",
  "Small Business & Startups",
  "Hospitality & Tourism",
  "Faith-Based Organizations",
  "Agriculture",
];

const stats = [
  { value: "30+", label: "Years Combined Experience" },
  { value: "5+", label: "Certifications" },
  { value: "10+", label: "Industries Served" },
  { value: "100%", label: "Minority-Owned" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0a1f44] via-[#0d2a5c] to-[#1a3a6b] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 text-sm font-medium px-3 py-1 rounded-full mb-6">
              <span className="w-2 h-2 bg-amber-400 rounded-full" />
              Certified Minority-Owned Business &bull; Federal Contract Ready
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Technology That{" "}
              <span className="text-amber-400">Connects, Empowers</span> &amp;
              Protects
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              GloCon Solutions delivers expertise in technology, data analytics,
              artificial intelligence, and cybersecurity — ensuring operational
              excellence for government, nonprofit, and private sector
              organizations.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-amber-500 text-[#0a1f44] px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition-colors text-lg"
              >
                Get Started Today
              </Link>
              <Link
                href="/services"
                className="border border-white/40 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors text-lg"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-[#0a1f44]">{stat.value}</div>
                <div className="text-sm font-medium text-[#0a1f44]/80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1f44]">
              What We Do
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Comprehensive technology solutions designed to help organizations
              of all sizes operate smarter, safer, and more efficiently.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-amber-400 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-[#0a1f44] mb-2 group-hover:text-amber-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-block bg-[#0a1f44] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d2a5c] transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Who We Help */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0a1f44] mb-4">
                Serving Diverse Sectors
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Whatever your industry, GloCon Solutions customizes technology
                solutions to help your organization succeed. From small
                businesses to federal agencies, we bring the same dedication to
                excellence.
              </p>
              <Link
                href="/who-we-help"
                className="inline-block border-2 border-[#0a1f44] text-[#0a1f44] px-6 py-3 rounded-lg font-semibold hover:bg-[#0a1f44] hover:text-white transition-colors"
              >
                See Who We Serve
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {industries.map((industry) => (
                <div
                  key={industry}
                  className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#0a1f44] flex items-center gap-2"
                >
                  <span className="w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0a1f44] to-[#1a3a6b] rounded-2xl p-10 md:p-14 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Decades of Leadership Experience
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed mb-8">
              Our co-founders bring over 30 years of combined expertise in
              executive analytics, cybersecurity, project management, data
              architecture, and systems implementation — trusted by small
              businesses through federal agencies.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/experience"
                className="bg-amber-500 text-[#0a1f44] px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition-colors"
              >
                Meet Our Team
              </Link>
              <Link
                href="/about"
                className="border border-white/40 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                About GloCon
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1f44] mb-4">
            Ready to Transform Your Organization?
          </h2>
          <p className="text-[#0a1f44]/80 text-lg mb-8">
            Let&apos;s discuss how AI, data analytics, cybersecurity, and
            marketing consulting solutions can take your organization to the next
            level.
          </p>
          <Link
            href="/contact"
            className="bg-[#0a1f44] text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-[#0d2a5c] transition-colors"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}

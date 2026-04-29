import Link from "next/link";

const services = [
  {
    icon: "🖥️",
    title: "IT Management & Support",
    tagline: "Reliable, secure, and always there when you need it.",
    description:
      "GloCon Solutions provides end-to-end IT management to keep your infrastructure running at peak performance. From proactive monitoring and maintenance to responsive helpdesk support, we ensure your systems are always ready for business.",
    features: [
      "Network design, setup, and monitoring",
      "Helpdesk and end-user support",
      "Cloud infrastructure management",
      "Disaster recovery planning",
      "Hardware and software lifecycle management",
    ],
  },
  {
    icon: "📊",
    title: "Data Analytics",
    tagline: "Turn data into decisions.",
    description:
      "We help organizations harness the power of their data. Our analytics solutions translate complex datasets into clear insights that empower executive teams to make timely, informed decisions and drive organizational growth.",
    features: [
      "Business intelligence dashboards",
      "Predictive analytics and modeling",
      "Data architecture and pipeline design",
      "Executive reporting and visualization",
      "Data governance and quality management",
    ],
  },
  {
    icon: "🤖",
    title: "AI Technology & Bots",
    tagline: "Intelligent automation for every workflow.",
    description:
      "Leverage the power of artificial intelligence to automate repetitive tasks, enhance customer experiences, and generate smarter outcomes. We develop custom AI models, chatbots, and intelligent workflow tools tailored to your specific needs.",
    features: [
      "Custom chatbot and virtual assistant development",
      "Machine learning model training and deployment",
      "Process automation with AI",
      "Natural language processing (NLP) solutions",
      "AI strategy and roadmap consulting",
    ],
  },
  {
    icon: "🌐",
    title: "Web Design & Development",
    tagline: "Modern digital experiences that work everywhere.",
    description:
      "We design and build modern, performant websites and web applications that represent your brand and serve your users. From simple marketing sites to complex portals and eCommerce platforms, we deliver clarity and usability on every device.",
    features: [
      "Responsive website design and development",
      "eCommerce and booking platform integration",
      "Content management system (CMS) setup",
      "SEO and performance optimization",
      "Ongoing maintenance and support",
    ],
  },
  {
    icon: "🔒",
    title: "Cybersecurity",
    tagline: "Protect what matters most.",
    description:
      "In an increasingly complex threat landscape, GloCon Solutions brings practical, proven cybersecurity expertise to organizations of all sizes. We help you identify vulnerabilities, implement controls, and build a culture of security across your organization.",
    features: [
      "Security risk assessments and audits",
      "Security policy development",
      "Threat detection and incident response",
      "Compliance support (NIST, HIPAA, CMMC, etc.)",
      "Third-party risk management",
    ],
  },
  {
    icon: "📦",
    title: "Procurement & Vendor Management",
    tagline: "Get the right tools at the right price.",
    description:
      "Navigating the technology marketplace can be overwhelming. GloCon Solutions acts as your strategic advisor to identify, evaluate, and negotiate the best hardware, software, and service contracts — saving you time and money.",
    features: [
      "Technology needs assessment",
      "Vendor identification and evaluation",
      "Contract negotiation and management",
      "License compliance and optimization",
      "Ongoing vendor relationship management",
    ],
  },
  {
    icon: "📣",
    title: "Marketing Consulting",
    tagline: "Grow your reach and impact.",
    description:
      "Beyond technology, GloCon Solutions helps organizations develop and execute marketing strategies that connect with their target audiences. We blend digital marketing best practices with data-driven insights to grow your reach.",
    features: [
      "Digital marketing strategy",
      "Social media management and campaigns",
      "Email marketing automation",
      "Brand positioning and messaging",
      "Analytics and campaign performance reporting",
    ],
  },
];

export default function Services() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-[#0a1f44] to-[#1a3a6b] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Comprehensive technology and consulting solutions designed to help
            your organization thrive in a digital world.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <div className="text-5xl mb-4">{service.icon}</div>
                <h2 className="text-2xl font-bold text-[#0a1f44] mb-1">
                  {service.title}
                </h2>
                <p className="text-amber-500 font-semibold mb-4">{service.tagline}</p>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
              <div className={`bg-gray-50 rounded-xl p-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <h3 className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-4">
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <span className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span className="text-gray-700 text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {idx < services.length - 1 && (
                <div className="lg:col-span-2 border-b border-gray-100" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-amber-500 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0a1f44] mb-4">
            Not Sure Where to Start?
          </h2>
          <p className="text-[#0a1f44]/80 mb-8">
            Contact us for a free consultation and we&apos;ll help identify the
            right solutions for your organization.
          </p>
          <Link
            href="/contact"
            className="bg-[#0a1f44] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d2a5c] transition-colors"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}

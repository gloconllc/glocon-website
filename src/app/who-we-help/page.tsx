import Link from "next/link";

const sectors = [
  {
    icon: "🏛️",
    title: "Government & Public Sector",
    description:
      "Supporting city and county governments with secure IT, digital services, data analytics, and public-facing solutions that improve constituent experiences and operational efficiency.",
    examples: [
      "Secure IT infrastructure",
      "Digital services modernization",
      "Data analytics and reporting",
      "Public-facing portal development",
    ],
  },
  {
    icon: "🤝",
    title: "Nonprofit Organizations",
    description:
      "Empowering nonprofits with affordable technology for donor management, community outreach, virtual events, and secure data systems — so you can focus on your mission.",
    examples: [
      "Donor management systems",
      "Virtual event platforms",
      "Outreach and communication tools",
      "Secure data management",
    ],
  },
  {
    icon: "🏥",
    title: "Healthcare",
    description:
      "Delivering HIPAA-compliant technology solutions that improve patient care, streamline operations, and protect sensitive health data for healthcare providers of all sizes.",
    examples: [
      "HIPAA compliance consulting",
      "Patient portal development",
      "Health data analytics",
      "Secure communication systems",
    ],
  },
  {
    icon: "🎓",
    title: "Education",
    description:
      "K-12 schools and charter schools receive IT infrastructure support, remote learning tools, student portal development, and cybersecurity solutions tailored for educational environments.",
    examples: [
      "IT infrastructure support",
      "Remote learning platforms",
      "Student portal development",
      "Cybersecurity for schools",
    ],
  },
  {
    icon: "🏨",
    title: "Hospitality & Tourism",
    description:
      "Streamlining hotel and resort operations through website management, online booking systems, and guest engagement platforms that drive direct bookings and enhance guest satisfaction.",
    examples: [
      "Booking system integration",
      "Guest engagement platforms",
      "Website design and management",
      "Review and reputation management",
    ],
  },
  {
    icon: "⛪",
    title: "Faith-Based Organizations",
    description:
      "Churches and ministries receive digital worship platforms, online giving and donation systems, and community outreach technology to extend their reach and deepen engagement.",
    examples: [
      "Online giving platforms",
      "Digital worship streaming",
      "Community outreach tools",
      "Member management systems",
    ],
  },
  {
    icon: "💼",
    title: "Small Business & Startups",
    description:
      "Providing web design, eCommerce solutions, and managed IT services tailored for growing companies — helping small businesses compete with enterprise-level technology.",
    examples: [
      "Website design and development",
      "eCommerce platform setup",
      "Managed IT services",
      "Marketing and growth consulting",
    ],
  },
  {
    icon: "📡",
    title: "ISPs & Telecommunications",
    description:
      "Assisting internet service providers and telecom firms with network optimization, customer experience improvements, and digital transformation to stay competitive.",
    examples: [
      "Network optimization",
      "Customer experience platforms",
      "Digital transformation strategy",
      "Data analytics for operations",
    ],
  },
  {
    icon: "🌾",
    title: "Agriculture",
    description:
      "Bringing smart technology to agri-businesses with data-driven farm management tools, equipment integration, IoT solutions, and secure remote access systems.",
    examples: [
      "Farm management software",
      "IoT and equipment integration",
      "Data analytics for yield optimization",
      "Secure remote access",
    ],
  },
  {
    icon: "🍽️",
    title: "Restaurants & Retail",
    description:
      "Modern point-of-sale integrations, inventory management, online ordering systems, and marketing technology to help food service and retail businesses grow and operate efficiently.",
    examples: [
      "Online ordering platforms",
      "POS and inventory integration",
      "eCommerce solutions",
      "Digital marketing campaigns",
    ],
  },
  {
    icon: "🏠",
    title: "Real Estate",
    description:
      "Technology solutions for real estate professionals including CRM platforms, listing websites, data analytics for market insights, and virtual tour integration.",
    examples: [
      "Property listing websites",
      "CRM platform setup",
      "Market data analytics",
      "Virtual tour integration",
    ],
  },
  {
    icon: "🚌",
    title: "Transportation & Sports",
    description:
      "Supporting transportation companies and sports organizations with scheduling systems, fleet management analytics, fan engagement platforms, and operations technology.",
    examples: [
      "Fleet management analytics",
      "Scheduling and dispatch systems",
      "Fan engagement platforms",
      "Operational dashboards",
    ],
  },
];

export default function WhoWeHelp() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-[#0a1f44] to-[#1a3a6b] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Who We Help</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            GloCon Solutions serves a wide range of industries and sectors.
            Whatever your mission, we customize technology solutions to help you
            succeed.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 bg-amber-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#0a1f44] text-lg font-medium max-w-3xl mx-auto">
            From federal agencies to local churches, from startups to school
            districts — if your organization relies on technology to achieve its
            goals, GloCon Solutions can help you do it better, safer, and
            smarter.
          </p>
        </div>
      </section>

      {/* Sectors grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sector) => (
              <div
                key={sector.title}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-amber-400 transition-all"
              >
                <div className="text-4xl mb-3">{sector.icon}</div>
                <h2 className="text-lg font-bold text-[#0a1f44] mb-2">
                  {sector.title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {sector.description}
                </p>
                <ul className="space-y-1">
                  {sector.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full flex-shrink-0" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0a1f44] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Don&apos;t See Your Industry?
          </h2>
          <p className="text-gray-300 mb-8">
            We work with organizations across all sectors. Contact us to discuss
            how we can customize a solution for your unique needs.
          </p>
          <Link
            href="/contact"
            className="bg-amber-500 text-[#0a1f44] px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition-colors"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </section>
    </>
  );
}

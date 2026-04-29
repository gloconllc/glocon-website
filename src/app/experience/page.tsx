import Link from "next/link";

const team = [
  {
    name: 'Wilton "John" Picou, III',
    role: "Co-Founder",
    focus: "Analytics & Data Science",
    bio: 'John specializes in analytics and data science with a background spanning nonprofits, healthcare, hospitality, tourism, and government sectors. He excels at "translating complex data into opportunities — empowering executive teams to make timely, informed decisions." His cross-industry experience gives him a rare ability to see patterns others miss and build data strategies that drive real organizational impact.',
    degrees: [
      "Master of Global Management",
      "Bachelor of Science in Management Information Systems",
    ],
    certs: ["AWS Certified Solutions Architect", "Certified ScrumMaster (CSM)"],
    color: "from-blue-700 to-blue-900",
  },
  {
    name: "Michael Stewart",
    role: "Co-Founder",
    focus: "Cybersecurity & IT Strategy",
    bio: "Michael brings deep expertise in cybersecurity and IT strategy, having served as Senior Manager of IT Security and Senior Business Systems Analyst. His approach emphasizes practicality, collaboration, and adherence to current industry best practices. Michael has guided organizations across the public sector, education, nonprofit, and private sectors through complex security transformations.",
    degrees: [
      "Master of Science in Cybersecurity",
      "MA in Information Technology Management",
      "Master of Business Administration",
      "Graduate Certificate in Threat and Detection",
    ],
    certs: [
      "CompTIA Security+",
      "Microsoft Azure Fundamentals",
      "Certified Third Party Risk Professional (CTPRP)",
    ],
    color: "from-[#0a1f44] to-[#1a3a6b]",
  },
];

const combinedExperience = [
  {
    area: "Executive Analytics",
    description: "Decades of experience turning data into executive strategy",
  },
  {
    area: "Cybersecurity",
    description: "Comprehensive security leadership across public and private sectors",
  },
  {
    area: "Project Management",
    description: "Agile and traditional PM methodologies for complex implementations",
  },
  {
    area: "Data Architecture",
    description: "End-to-end data system design, from ingestion to visualization",
  },
  {
    area: "Systems Implementation",
    description: "Enterprise system deployments across diverse organizational sizes",
  },
  {
    area: "Cloud Platforms",
    description: "AWS and Azure certified expertise for modern cloud environments",
  },
];

export default function Experience() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-[#0a1f44] to-[#1a3a6b] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Experience</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Meet the experienced leaders behind GloCon Solutions and learn about
            the combined expertise they bring to every engagement.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0a1f44]">Leadership Team</h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              Over 30 years of combined expertise in technology, analytics, and
              cybersecurity — trusted by small businesses through federal agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {team.map((member) => (
              <div
                key={member.name}
                className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className={`bg-gradient-to-br ${member.color} text-white p-8`}>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl mb-4">
                    👤
                  </div>
                  <h3 className="text-2xl font-bold">{member.name}</h3>
                  <p className="text-gray-300">{member.role}</p>
                  <span className="inline-block mt-2 bg-amber-500 text-[#0a1f44] text-xs font-semibold px-3 py-1 rounded-full">
                    {member.focus}
                  </span>
                </div>
                <div className="p-8">
                  <p className="text-gray-600 leading-relaxed mb-6">{member.bio}</p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                        Education
                      </h4>
                      <ul className="space-y-1">
                        {member.degrees.map((deg) => (
                          <li key={deg} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-amber-500 mt-0.5">▸</span>
                            {deg}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                        Certifications
                      </h4>
                      <ul className="space-y-1">
                        {member.certs.map((cert) => (
                          <li key={cert} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-amber-500 mt-0.5">▸</span>
                            {cert}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Combined expertise */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0a1f44]">
              Combined Areas of Expertise
            </h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              Together, our co-founders bring a complementary set of skills that
              covers the full spectrum of modern technology leadership.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {combinedExperience.map((item) => (
              <div
                key={item.area}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-8 h-1 bg-amber-500 rounded mb-3" />
                <h3 className="font-bold text-[#0a1f44] mb-1">{item.area}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors served */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#0a1f44] mb-4">
            Sectors We&apos;ve Served
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-10">
            Our leadership team&apos;s experience spans a wide range of
            industries, giving us the cross-sector perspective to solve complex
            organizational challenges.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Government",
              "Healthcare",
              "Nonprofit",
              "Hospitality & Tourism",
              "Education",
              "Private Sector",
              "Public Sector",
              "Federal Agencies",
              "Small Business",
            ].map((sector) => (
              <span
                key={sector}
                className="bg-[#0a1f44] text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-amber-500 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0a1f44] mb-4">
            Bring Our Experience to Your Organization
          </h2>
          <p className="text-[#0a1f44]/80 mb-8">
            Contact us to discuss your technology challenges and let our team
            put their expertise to work for you.
          </p>
          <Link
            href="/contact"
            className="bg-[#0a1f44] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d2a5c] transition-colors"
          >
            Start the Conversation
          </Link>
        </div>
      </section>
    </>
  );
}

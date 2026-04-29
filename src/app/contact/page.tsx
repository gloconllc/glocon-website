"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-[#0a1f44] to-[#1a3a6b] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Ready to discuss how GloCon Solutions can help your organization?
            Reach out to us directly or fill out the form below.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-bold text-[#0a1f44] mb-8">
                Get In Touch
              </h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    👤
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a1f44] text-lg">
                      Wilton &ldquo;John&rdquo; Picou, III
                    </h3>
                    <p className="text-gray-500 text-sm mb-2">
                      Co-Founder — Analytics & Data Science
                    </p>
                    <a
                      href="tel:9493091826"
                      className="flex items-center gap-2 text-[#0a1f44] hover:text-amber-500 transition-colors font-medium"
                    >
                      <span>📞</span> 949-309-1826
                    </a>
                    <a
                      href="mailto:John.Picou@gloconsolutions.com"
                      className="flex items-center gap-2 text-[#0a1f44] hover:text-amber-500 transition-colors font-medium mt-1 break-all"
                    >
                      <span>✉️</span> John.Picou@gloconsolutions.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    👤
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a1f44] text-lg">
                      Michael Stewart
                    </h3>
                    <p className="text-gray-500 text-sm mb-2">
                      Co-Founder — Cybersecurity & IT Strategy
                    </p>
                    <a
                      href="tel:3145145133"
                      className="flex items-center gap-2 text-[#0a1f44] hover:text-amber-500 transition-colors font-medium"
                    >
                      <span>📞</span> 314-514-5133
                    </a>
                    <a
                      href="mailto:Michael.stewart@gloconsolutions.com"
                      className="flex items-center gap-2 text-[#0a1f44] hover:text-amber-500 transition-colors font-medium mt-1 break-all"
                    >
                      <span>✉️</span> Michael.stewart@gloconsolutions.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Services callout */}
              <div className="mt-10 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-[#0a1f44] mb-3">
                  How Can We Help?
                </h3>
                <ul className="space-y-2">
                  {[
                    "AI & Data Analytics",
                    "Cybersecurity Consulting",
                    "IT Management & Support",
                    "Web Design & Development",
                    "Marketing Consulting",
                    "Federal Contracting",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-[#0a1f44] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-600">
                    Thank you for reaching out. A member of our team will be in
                    touch with you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-1"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-1"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-sm font-semibold text-gray-700 mb-1"
                    >
                      Organization
                    </label>
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="Your company or organization"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-semibold text-gray-700 mb-1"
                    >
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select a service...</option>
                      <option>IT Management & Support</option>
                      <option>Data Analytics</option>
                      <option>AI Technology & Bots</option>
                      <option>Web Design & Development</option>
                      <option>Cybersecurity</option>
                      <option>Procurement & Vendor Management</option>
                      <option>Marketing Consulting</option>
                      <option>Federal Contracting</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700 mb-1"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                      placeholder="Tell us about your organization and what you're looking for..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0a1f44] text-white py-3 rounded-lg font-semibold hover:bg-[#0d2a5c] transition-colors text-lg"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

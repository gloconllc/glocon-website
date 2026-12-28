import type { Metadata } from "next";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How GloCon Solutions handles information on gloconsolutions.com.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy policy" lead="Effective December 2, 2026." />
      <section className="band">
        <div className="wrap">
          <article className="prose">
            <p>GloCon Solutions, LLC (&quot;GloCon,&quot; &quot;we&quot;) operates gloconsolutions.com. This policy explains what information we collect through this website and how we use it.</p>
            <h2>Information you send us</h2>
            <p>When you email or call us, or use the contact page to prepare an email, we receive the information you choose to share, such as your name, email address, organization, and message. The contact page does not store your message; it opens your own email app. We use what you send only to respond to you and to discuss working together.</p>
            <h2>Website analytics</h2>
            <p>We use Vercel Web Analytics to understand which pages are read and how visitors move through the site. It reports aggregated page views and referrers and is designed to work without cookies. We do not use it to identify individual visitors.</p>
            <h2>Interactive tools</h2>
            <p>The data lab, the one more night calculator, and the AI readiness self-check run in your browser. The answers and figures you enter are not sent to us or stored by us.</p>
            <h2>What we do not do</h2>
            <ul>
              <li>We do not sell or rent personal information.</li>
              <li>We do not use advertising cookies or cross-site tracking on this website.</li>
              <li>We do not name clients without their written approval.</li>
            </ul>
            <h2>Your choices and rights</h2>
            <p>You may ask us what information we hold about you, ask us to correct it, or ask us to delete it. California residents may have additional rights under the California Consumer Privacy Act. Email John.Picou@gloconsolutions.com to make a request.</p>
            <h2>Changes</h2>
            <p>We will post any changes to this policy on this page with a new effective date.</p>
            <h2>Contact</h2>
            <p>GloCon Solutions, LLC, Saint Louis, Missouri and Laguna Beach, California. Email John.Picou@gloconsolutions.com.</p>
          </article>
        </div>
      </section>
    </>
  );
}

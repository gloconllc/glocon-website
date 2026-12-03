import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import ReadinessCheck from "@/components/ReadinessCheck";

export const metadata: Metadata = {
  title: "Free AI readiness self-check",
  description: "Answer nine questions about your data, policy, and people to see how ready your organization is for AI. Free, private, and instant.",
  alternates: { canonical: "/ai-readiness" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Free self-check" title="How ready is your organization for AI?" lead="Nine questions. About two minutes. Your answers never leave your browser." />
      <section className="band"><div className="wrap" style={{ maxWidth: 960 }}><ReadinessCheck /></div></section>
    </>
  );
}

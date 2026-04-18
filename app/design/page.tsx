"use client";

import { Calendar, Code, FileText, User, Clock } from "lucide-react";
import Link from "next/link";
import AboutUsSection from "@/components/ui/about-us-section";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { MessageDock } from "@/components/ui/message-dock";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const timelineData = [
  { id: 1, title: "Planning", date: "Jan 2024", content: "Project planning and requirements gathering phase.", category: "Planning", icon: Calendar, relatedIds: [2], status: "completed" as const, energy: 100 },
  { id: 2, title: "Design", date: "Feb 2024", content: "UI/UX design and system architecture.", category: "Design", icon: FileText, relatedIds: [1, 3], status: "completed" as const, energy: 90 },
  { id: 3, title: "Development", date: "Mar 2024", content: "Core features implementation and testing.", category: "Development", icon: Code, relatedIds: [2, 4], status: "in-progress" as const, energy: 60 },
  { id: 4, title: "Testing", date: "Apr 2024", content: "User testing and bug fixes.", category: "Testing", icon: User, relatedIds: [3, 5], status: "pending" as const, energy: 30 },
  { id: 5, title: "Release", date: "May 2024", content: "Final deployment and release.", category: "Release", icon: Clock, relatedIds: [4], status: "pending" as const, energy: 10 },
];

export default function DesignPage() {
  return (
    <div className="bg-background">
      <section className="bg-gradient-to-br from-slate-900 to-slate-700 px-4 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-4xl font-bold">Design Preview</h1>
          <p className="text-white/80">
            This preview now uses your provided UI blocks directly. We can merge chosen sections into the real homepage next.
          </p>
          <Link
            href="/design/scroll-hero"
            className="mt-6 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-white/90"
          >
            Open Scroll Hero Demo
          </Link>
        </div>
      </section>

      <AboutUsSection />

      <section className="px-4 py-20">
        <div className="mx-auto mb-8 max-w-5xl text-center">
          <h2 className="text-3xl font-bold">Client Testimonials</h2>
        </div>
        <div className="mx-auto max-w-7xl">
          <StaggerTestimonials />
        </div>
      </section>

      <section className="bg-black px-4 py-20">
        <div className="mx-auto mb-8 max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-white">Project Timeline</h2>
        </div>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-white/10">
          <RadialOrbitalTimeline timelineData={timelineData} />
        </div>
      </section>

      <MessageDock />
    </div>
  );
}

"use client";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { MapPin, Mountain, Waves, Users } from "lucide-react";

const highlights = [
  {
    icon: Mountain,
    title: "Tian Shan Mountains",
    desc: "The Celestial Mountains stretch across the entire south of Kyrgyzstan — glaciers, eagles, and absolute silence above 4,000 m.",
  },
  {
    icon: Waves,
    title: "Issyk-Kul & Ala-Kul",
    desc: "Two legendary lakes — one warm and vast, one turquoise and alpine — both surrounded by peaks straight from a painting.",
  },
  {
    icon: Users,
    title: "Nomadic Culture",
    desc: "Yurt camps, kumiss, eagle hunters, and traditions carried across centuries. A living culture unlike anywhere else on earth.",
  },
  {
    icon: MapPin,
    title: "Growing Opportunities",
    desc: "Bishkek's startup scene, remote internships with NGOs, and a government actively attracting international talent.",
  },
];

export default function KyrgyzstanScrollHeroPage() {
  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc="https://www.youtube.com/watch?v=GwU-Ot0Ge5Y"
        bgImageSrc="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80"
        title="Discover Kyrgyzstan"
        date="Central Asia"
        scrollToExpand="Scroll to explore"
        textBlend
      >
        <div
          className="max-w-5xl mx-auto"
          style={{ color: "var(--txt)" }}
        >
          {/* Intro */}
          <div className="mb-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: "var(--brand-light)" }}>
              Carrierra × Kyrgyzstan
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-5" style={{ color: "var(--txt)" }}>
              The land of mountains,<br className="hidden md:block" /> nomads & opportunity
            </h2>
            <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--txt-muted)" }}>
              Kyrgyzstan is one of Central Asia's best-kept secrets — stunning nature,
              a warm culture, and a fast-growing professional ecosystem waiting for the right people.
            </p>
          </div>

          {/* Highlight grid */}
          <div className="grid sm:grid-cols-2 gap-5 mb-14">
            {highlights.map((h) => (
              <div key={h.title} className="glass rounded-2xl p-6 card-hover">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-light))",
                    boxShadow: "0 6px 20px -4px var(--brand-glow)",
                  }}
                >
                  <h.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg mb-2" style={{ color: "var(--txt)" }}>{h.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--txt-muted)" }}>{h.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="/jobs"
              className="btn-accent inline-flex items-center gap-2 text-white px-8 py-4 rounded-xl font-semibold"
            >
              Browse Kyrgyzstan Opportunities
            </a>
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}

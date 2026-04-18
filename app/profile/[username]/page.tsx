"use client";
import { internProfiles } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPin, Download, Mail, Github, Linkedin, Globe, CheckCircle } from "lucide-react";

const levelStyle = (level: string) => {
  if (level === "expert")       return { background: "color-mix(in srgb, var(--brand) 15%, var(--bg-raised))", color: "var(--brand-light)", border: "1px solid color-mix(in srgb, var(--brand) 30%, transparent)" };
  if (level === "intermediate") return { background: "var(--bg-raised)", color: "var(--txt)", border: "1px solid var(--c-border)" };
  return { background: "var(--bg-raised)", color: "var(--txt-muted)", border: "1px solid var(--c-border)" };
};

const rarityStyle = (rarity: string) => {
  if (rarity === "legendary") return { background: "color-mix(in srgb, #f59e0b 12%, var(--bg-raised))", border: "1px solid #f59e0b50" };
  if (rarity === "rare")      return { background: "color-mix(in srgb, var(--brand) 10%, var(--bg-raised))", border: "1px solid color-mix(in srgb, var(--brand) 25%, transparent)" };
  return { background: "var(--bg-raised)", border: "1px solid var(--c-border)" };
};

export default function ProfilePage({ params }: { params: { username: string } }) {
  const profile = internProfiles.find((p) => p.username === params.username);
  if (!profile) notFound();

  const grouped = profile.skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {} as Record<string, typeof profile.skills>);

  return (
    <div className="max-w-5xl mx-auto px-5 py-10" style={{ background: "var(--bg)" }}>
      <div className="grid lg:grid-cols-3 gap-6">

        {/* ── Left column ── */}
        <div className="flex flex-col gap-5">

          {/* Profile card */}
          <div className="glass rounded-2xl p-6 text-center card-hover">
            <div className="relative inline-block mb-4">
              <Image src={profile.avatar} alt={profile.name} width={96} height={96}
                className="rounded-full mx-auto"
              style={{ outline: "4px solid color-mix(in srgb, var(--brand) 30%, transparent)", outlineOffset: "2px" }} />
              <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2"
                style={{ borderColor: "var(--bg)" }} />
            </div>
            <h1 className="text-xl font-bold" style={{ color: "var(--txt)" }}>{profile.name}</h1>
            <p className="text-sm font-medium mt-0.5" style={{ color: "var(--brand-light)" }}>{profile.title}</p>
            <p className="text-xs mt-1.5 flex items-center justify-center gap-1" style={{ color: "var(--txt-muted)" }}>
              <MapPin className="w-3 h-3" />{profile.location}
            </p>

            <div className="flex justify-center gap-3 mt-4">
              {profile.socialLinks.linkedin && (
                <a href={profile.socialLinks.linkedin} aria-label="LinkedIn" className="transition-colors" style={{ color: "var(--txt-muted)" }}>
                  <Linkedin className="w-4 h-4 hover:opacity-70" />
                </a>
              )}
              {profile.socialLinks.github && (
                <a href={profile.socialLinks.github} aria-label="GitHub" className="transition-colors" style={{ color: "var(--txt-muted)" }}>
                  <Github className="w-4 h-4 hover:opacity-70" />
                </a>
              )}
              {profile.socialLinks.portfolio && (
                <a href={profile.socialLinks.portfolio} aria-label="Portfolio" className="transition-colors" style={{ color: "var(--txt-muted)" }}>
                  <Globe className="w-4 h-4 hover:opacity-70" />
                </a>
              )}
            </div>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2.5 rounded-xl glass transition-colors"
                style={{ color: "var(--txt-muted)" }}>
                <Download className="w-3 h-3" /> Resume
              </button>
              <button className="btn-accent flex-1 flex items-center justify-center gap-1.5 text-white text-xs py-2.5 rounded-xl">
                <Mail className="w-3 h-3" /> Contact
              </button>
            </div>

            <div className="mt-5">
              <div className="flex justify-between text-xs mb-1.5" style={{ color: "var(--txt-muted)" }}>
                <span>Profile completion</span><span style={{ color: "var(--brand-light)" }}>{profile.profileCompletion}%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--c-border)" }}>
                <div className="h-full rounded-full" style={{ width: `${profile.profileCompletion}%`, background: "linear-gradient(90deg, var(--brand), var(--brand-light))" }} />
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="glass rounded-2xl p-5 card-hover">
            <h2 className="font-semibold mb-4" style={{ color: "var(--txt)" }}>Skills</h2>
            {Object.entries(grouped).map(([cat, skills]) => (
              <div key={cat} className="mb-4 last:mb-0">
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--txt-muted)" }}>{cat}</p>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s) => (
                    <span key={s.name} className="text-xs px-2.5 py-0.5 rounded-full font-medium" style={levelStyle(s.level)}>
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Badges */}
          <div className="glass rounded-2xl p-5 card-hover">
            <h2 className="font-semibold mb-4" style={{ color: "var(--txt)" }}>Badges</h2>
            <div className="grid grid-cols-3 gap-2">
              {profile.badges.map((b) => (
                <div key={b.name} title={b.description}
                  className="flex flex-col items-center p-2.5 rounded-xl text-center cursor-help"
                  style={rarityStyle(b.rarity)}>
                  <span className="text-2xl mb-1">{b.icon}</span>
                  <span className="text-xs font-medium leading-tight" style={{ color: "var(--txt)" }}>{b.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="lg:col-span-2 flex flex-col gap-5">

          {/* Bio */}
          <div className="glass rounded-2xl p-6 card-hover">
            <h2 className="font-semibold mb-3" style={{ color: "var(--txt)" }}>About</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--txt-muted)" }}>{profile.bio}</p>
          </div>

          {/* Internship timeline */}
          <div className="glass rounded-2xl p-6 card-hover">
            <h2 className="font-semibold mb-5" style={{ color: "var(--txt)" }}>Internship History</h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px" style={{ background: "var(--c-border)" }} />
              <div className="flex flex-col gap-6">
                {profile.internships.map((exp, i) => (
                  <div key={i} className="pl-10 relative">
                    <div className="absolute left-3 top-1.5 w-3 h-3 rounded-full border-2 -translate-x-1/2"
                      style={{ background: "var(--brand)", borderColor: "var(--bg)", boxShadow: `0 0 0 3px color-mix(in srgb, var(--brand) 25%, transparent)` }} />
                    <div className="flex items-start justify-between mb-1 gap-4">
                      <div>
                        <p className="font-semibold text-sm" style={{ color: "var(--txt)" }}>{exp.role}</p>
                        <p className="text-xs font-medium" style={{ color: "var(--brand-light)" }}>{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs flex-shrink-0" style={{ color: "var(--txt-muted)" }}>
                        <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                        {exp.startDate} – {exp.endDate}
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--txt-muted)" }}>{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((s) => (
                        <span key={s} className="text-xs px-2 py-0.5 rounded-full glass" style={{ color: "var(--txt-muted)" }}>{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="glass rounded-2xl p-6 card-hover">
            <h2 className="font-semibold mb-4" style={{ color: "var(--txt)" }}>Recommendation Letters</h2>
            <div className="flex flex-col gap-3">
              {profile.recommendations.map((rec, i) => (
                <div key={i} className="rounded-xl p-4"
                  style={{ background: "color-mix(in srgb, #22c55e 8%, var(--bg-raised))", border: "1px solid #22c55e30" }}>
                  <div className="flex items-start justify-between mb-2 gap-3">
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--txt)" }}>{rec.from}</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--txt-muted)" }}>{rec.role} · {rec.company} · {rec.date}</p>
                    </div>
                    <span className="text-xs bg-green-600 text-white px-2.5 py-0.5 rounded-full font-medium flex-shrink-0">✓ Verified</span>
                  </div>
                  <p className="text-sm leading-relaxed italic" style={{ color: "var(--txt-muted)" }}>"{rec.letter}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* SkillCoins */}
          <div className="rounded-2xl p-5 flex items-center justify-between"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 8px 30px -6px var(--brand-glow)" }}>
            <div>
              <p className="text-sm font-medium text-white/70">SkillCoins Balance</p>
              <p className="text-3xl font-bold mt-1 text-white">💰 {profile.skillCoins.toLocaleString()}</p>
            </div>
            <a href="/shop" className="text-sm px-4 py-2 rounded-xl font-semibold transition-colors"
              style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}>
              Visit Shop
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { jobs } from "@/lib/mock-data";
import JobCard from "@/components/ui/JobCard";
import { GooeyFilter } from "@/components/ui/gooey-filter";
import { PixelTrail } from "@/components/ui/pixel-trail";
import { useScreenSize } from "@/hooks/use-screen-size";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { HoverPeek } from "@/components/ui/link-preview";
import { BackgroundPlus } from "@/components/ui/background-plus";
import {
  ArrowRight, BookOpen, Sparkles,
  MessageCircle, Zap, Shield, Globe, TrendingUp,
  Star, User, Award, MapPin, Calendar,
} from "lucide-react";

/* ── helpers ─────────────────────────────────────────── */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let n = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
      n += step;
      if (n >= target) { setCount(target); clearInterval(t); }
      else setCount(n);
    }, 20);
    return () => clearInterval(t);
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.45, ease: "easeOut" },
});

/* ── data ─────────────────────────────────────────────── */
const stats = [
  { label: "Interns Placed",    target: 2400, suffix: "+" },
  { label: "Partner Companies", target: 340,  suffix: "+" },
  { label: "Satisfaction Rate", target: 98,   suffix: "%" },
  { label: "Countries",         target: 45,   suffix: ""  },
];

const features = [
  { icon: <Zap className="w-5 h-5" />,    title: "AI-Powered Matching",  desc: "Algorithms that surface roles perfectly aligned to your skills."   },
  { icon: <Shield className="w-5 h-5" />, title: "Verified Companies",   desc: "Every employer is vetted — only legitimate, quality opportunities." },
  { icon: <Globe className="w-5 h-5" />,  title: "Global Network",       desc: "Connect with internships across 45 countries and 12 industries."   },
];

const exampleAccount = {
  name: "Alex Chen",
  title: "Computer Science Student",
  university: "Stanford University",
  location: "San Francisco, CA",
  joined: "March 2025",
  skills: ["React", "TypeScript", "Python", "Machine Learning", "Node.js"],
  badges: ["Top Applicant", "AI Learner", "Profile Complete"],
  profileStats: [
    { label: "Applications", value: 12 },
    { label: "Interviews",   value: 4  },
    { label: "Saved Jobs",   value: 28 },
  ],
};

/* ── sections ─────────────────────────────────────────── */
function HeroSection() {
  const screenSize = useScreenSize();
  return (
    <section className="relative overflow-hidden min-h-[94vh] flex items-center">
      {/* Ambient glows */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 55% at 50% -5%, color-mix(in srgb, var(--brand) 20%, transparent), transparent)" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 35% at 85% 85%, color-mix(in srgb, var(--brand-light) 12%, transparent), transparent)" }} />

      {/* Plus pattern */}
      <BackgroundPlus plusColor="#6366f1" plusSize={60} fade />

      {/* Grid lines */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(rgba(129,140,248,1) 1px,transparent 1px),linear-gradient(90deg,rgba(129,140,248,1) 1px,transparent 1px)", backgroundSize: "80px 80px" }} />

      {/* Gooey pixel trail */}
      <GooeyFilter id="gooey-hero" strength={6} />
      <div className="absolute inset-0 z-0" style={{ filter: "url(#gooey-hero)" }}>
        <PixelTrail
          pixelSize={screenSize.lessThan("md") ? 18 : 26}
          fadeDuration={0} delay={350}
          pixelClassName="bg-[color-mix(in_srgb,var(--brand)_60%,transparent)]"
        />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-24 left-12 w-56 h-56 rounded-full blur-3xl pointer-events-none animate-[glow-pulse_4s_ease-in-out_infinite] opacity-20" style={{ background: "var(--brand)" }} />
      <div className="absolute bottom-24 right-12 w-72 h-72 rounded-full blur-3xl pointer-events-none animate-[glow-pulse_5s_ease-in-out_infinite_1s] opacity-15" style={{ background: "var(--brand-light)" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-5 py-36 text-center">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }}>
          <motion.span initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 glass text-sm font-medium px-4 py-1.5 rounded-full mb-7"
            style={{ color: "var(--brand-light)", border: "1px solid color-mix(in srgb, var(--brand) 30%, transparent)" }}>
            <Zap className="w-3.5 h-3.5" style={{ color: "var(--brand-light)" }} />
            Now featuring AI-powered learning tools
          </motion.span>

          <h1 className="text-5xl md:text-[5.5rem] font-extrabold tracking-tight mb-6 leading-[1.05]" style={{ color: "var(--txt)" }}>
            Your gateway to<br className="hidden md:block" />
            <span className="shimmer-text"> meaningful internships</span>
          </h1>

          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--txt-muted)" }}>
            Build skills, earn certificates, and launch your career with AI‑powered tools and verified opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/jobs"
              className="btn-accent inline-flex items-center justify-center gap-2 text-white px-9 py-4 rounded-xl font-semibold shadow-lg hover:-translate-y-0.5" style={{ boxShadow: "0 8px 30px -6px var(--brand-glow)" }}>
              Find Internships <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/jobs"
              className="inline-flex items-center justify-center gap-2 glass px-9 py-4 rounded-xl font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{ color: "var(--txt)" }}>
              Post a Job
            </Link>
          </div>

          {/* Sponsor */}
          <p className="mt-8 text-sm" style={{ color: "var(--txt-muted)" }}>
            Powered by{" "}
            <HoverPeek url="https://anthropic.com" peekWidth={220} peekHeight={130}>
              <a href="https://anthropic.com" target="_blank" rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 underline decoration-dotted decoration-indigo-700 transition-colors font-medium">
                Sponsor
              </a>
            </HoverPeek>
          </p>
        </motion.div>

        {/* Trust strip */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm" style={{ color: "var(--txt-muted)" }}>
          <span className="flex items-center gap-2"><Shield className="w-4 h-4" style={{ color: "var(--brand-light)" }} /> Verified companies</span>
          <span className="w-1 h-1 rounded-full" style={{ background: "var(--c-border)" }} />
          <span className="flex items-center gap-2"><Star className="w-4 h-4" style={{ color: "var(--brand-light)" }} /> 4.9 / 5 rating</span>
          <span className="w-1 h-1 rounded-full" style={{ background: "var(--c-border)" }} />
          <span className="flex items-center gap-2"><Globe className="w-4 h-4" style={{ color: "var(--brand-light)" }} /> 45 countries</span>
        </motion.div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="border-y border-white/5 glass py-14 px-5 relative overflow-hidden">
      <BackgroundPlus plusColor="#818cf8" plusSize={50} fade />
      <div className="relative max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {stats.map((s, i) => (
          <motion.div key={s.label} {...fade(i * 0.09)}>
            <div className="text-4xl md:text-5xl font-black gradient-text mb-1">
              <Counter target={s.target} suffix={s.suffix} />
            </div>
            <div className="text-sm" style={{ color: "var(--txt-muted)" }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-5 py-24">
      <motion.div {...fade()} className="text-center mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: "var(--brand-light)" }}>Why choose us</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "var(--txt)" }}>Built for your success</h2>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <motion.div key={f.title} {...fade(i * 0.11)}
            className="glass rounded-2xl p-7 card-hover">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-5 shadow-lg"
              style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 6px 20px -4px var(--brand-glow)" }}>
              {f.icon}
            </div>
            <h3 className="font-semibold text-lg mb-2" style={{ color: "var(--txt)" }}>{f.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--txt-muted)" }}>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function AccountSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-5 py-16">
      {/* subtle plus bg */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
        <BackgroundPlus plusColor="#a78bfa" plusSize={50} fade />
      </div>

      <motion.div {...fade()} className="relative text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: "var(--brand-light)" }}>Your Profile</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "var(--txt)" }}>Example Account</h2>
        <p className="text-sm mt-2" style={{ color: "var(--txt-muted)" }}>Sign in to unlock your full dashboard</p>
      </motion.div>

      <div className="relative grid md:grid-cols-3 gap-5">
        {/* Identity card */}
        <motion.div {...fade(0.05)} className="glass rounded-2xl p-7 card-hover flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-black mb-4 shadow-xl"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 10px 40px -8px var(--brand-glow)" }}>A</div>
          <h3 className="font-bold text-lg" style={{ color: "var(--txt)" }}>{exampleAccount.name}</h3>
          <p className="text-sm mt-1" style={{ color: "var(--txt-muted)" }}>{exampleAccount.title}</p>
          <div className="flex items-center gap-1.5 text-xs mt-2" style={{ color: "var(--txt-muted)" }}><MapPin className="w-3 h-3" />{exampleAccount.location}</div>
          <div className="flex items-center gap-1.5 text-xs mt-1" style={{ color: "var(--txt-muted)" }}><Calendar className="w-3 h-3" />Joined {exampleAccount.joined}</div>
          <div className="flex flex-wrap gap-2 mt-5 justify-center">
            {exampleAccount.badges.map((b) => (
              <span key={b} className="text-xs px-2.5 py-1 rounded-full flex items-center gap-1 glass" style={{ color: "var(--brand-light)" }}>
                <Award className="w-3 h-3" />{b}
              </span>
            ))}
          </div>
          <div className="w-full mt-6 pt-5 border-t border-[var(--c-border)] grid grid-cols-3 gap-2">
            {exampleAccount.profileStats.map((s) => (
              <div key={s.label}>
                <p className="font-bold text-xl" style={{ color: "var(--txt)" }}>{s.value}</p>
                <p className="text-[10px] mt-0.5" style={{ color: "var(--txt-muted)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills card */}
        <motion.div {...fade(0.12)} className="glass rounded-2xl p-7 card-hover">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 shadow-lg text-white"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 6px 20px -4px var(--brand-glow)" }}>
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-lg mb-0.5" style={{ color: "var(--txt)" }}>{exampleAccount.university}</h3>
          <p className="text-sm mb-6" style={{ color: "var(--txt-muted)" }}>Class of 2026 · Computer Science</p>
          <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--txt-muted)" }}>Skills</p>
          <div className="flex flex-wrap gap-2">
            {exampleAccount.skills.map((s) => (
              <span key={s} className="text-xs px-3 py-1.5 glass rounded-lg" style={{ color: "var(--txt-muted)" }}>{s}</span>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-[var(--c-border)]">
            <div className="flex justify-between text-xs mb-2" style={{ color: "var(--txt-muted)" }}>
              <span>Profile strength</span><span style={{ color: "var(--brand-light)" }}>78%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "var(--c-border)" }}>
              <div className="h-full rounded-full" style={{ width: "78%", background: "linear-gradient(90deg, var(--brand), var(--brand-light))" }} />
            </div>
            <p className="text-xs mt-2" style={{ color: "var(--txt-muted)" }}>Add a portfolio link to reach 90%</p>
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div {...fade(0.19)} className="glass rounded-2xl p-7 card-hover">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 shadow-lg text-white"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 6px 20px -4px var(--brand-glow)" }}>
            <User className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-lg mb-5" style={{ color: "var(--txt)" }}>Quick Actions</h3>
          <div className="flex flex-col gap-2.5">
            {[
              { label: "View Full Profile",  href: "/profile/alex-chen", icon: User },
              { label: "Browse Jobs",        href: "/jobs",              icon: Globe },
              { label: "AI Tutor",           href: "/learn/tutor",       icon: BookOpen },
              { label: "My Applications",    href: "/jobs",              icon: TrendingUp },
              { label: "Messages",           href: "#",                  icon: MessageCircle },
            ].map((a) => (
              <Link key={a.label} href={a.href}
                className="flex items-center justify-between glass rounded-xl px-4 py-3 text-sm transition-all duration-200 group"
                style={{ color: "var(--txt-muted)" }}>
                <span className="flex items-center gap-3">
                  <a.icon className="w-4 h-4" style={{ color: "var(--brand-light)" }} />{a.label}
                </span>
                <ArrowRight className="w-3.5 h-3.5 transition-colors" style={{ color: "var(--txt-muted)" }} />
              </Link>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-white/5">
            <Link href="/profile/alex-chen"
              className="btn-accent w-full flex items-center justify-center gap-2 text-white rounded-xl py-3 text-sm font-semibold">
              Sign In / Create Account
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function KyrgyzstanSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Full-bleed background image with overlay */}
      <div className="relative min-h-[70vh] flex items-center justify-center">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80')" }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />
        {/* Brand color tint at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{ background: "linear-gradient(to top, color-mix(in srgb, var(--brand) 20%, transparent), transparent)" }} />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 py-24 text-center">
          <motion.div {...fade()}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] mb-5 text-white/60">
              Carrierra × Kyrgyzstan
            </p>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Mountains. Nomads.<br />
              <span className="shimmer-text">Opportunity.</span>
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              One of Central Asia's most breathtaking countries is also home to a
              fast-growing startup ecosystem and international internship openings.
              Scroll through the landscape and discover what awaits.
            </p>
            <Link
              href="/design/scroll-hero"
              className="btn-accent inline-flex items-center gap-2.5 text-white px-9 py-4 rounded-xl font-semibold text-base"
              style={{ boxShadow: "0 8px 30px -6px var(--brand-glow)" }}
            >
              <ArrowRight className="w-5 h-5" />
              Experience the Journey
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative py-10 px-5">
      <BackgroundPlus plusColor="#6366f1" plusSize={55} fade />
      <motion.div {...fade()} className="relative text-center mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: "var(--brand-light)" }}>Social Proof</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "var(--txt)" }}>What our users say</h2>
      </motion.div>
      <StaggerTestimonials />
    </section>
  );
}

function JobsSection() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-indigo-400 text-xs font-semibold uppercase tracking-[0.18em] mb-2">Open Roles</p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "var(--txt)" }}>Latest Opportunities</h2>
        </div>
        <Link href="/jobs" className="text-indigo-400 text-sm font-medium hover:text-indigo-300 transition-colors flex items-center gap-1 mb-1">
          View all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {jobs.slice(0, 6).map((job, i) => (
          <motion.div key={job.id} {...fade(i * 0.06)}>
            <JobCard job={job} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="max-w-4xl mx-auto px-5 py-20">
      <motion.div {...fade()} className="relative glass rounded-3xl p-14 overflow-hidden text-center">
        <BackgroundPlus plusColor="#818cf8" plusSize={48} fade />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(99,102,241,0.1),transparent)]" />
        <div className="relative">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-900/40">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--txt)" }}>Learn smarter with AI</h2>
          <p className="mb-9 max-w-lg mx-auto leading-relaxed" style={{ color: "var(--txt-muted)" }}>
            Homework help, practice quizzes, and a personal AI tutor — all completely free.
          </p>
          <Link href="/learn"
            className="btn-accent inline-flex items-center gap-2 text-white px-9 py-4 rounded-xl font-semibold hover:-translate-y-0.5">
            Explore Learning Hub <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

/* ── page ─────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="relative" style={{ background: "var(--bg)" }}>
      <HeroSection />
      <StatsBar />
      <FeaturesSection />
      <AccountSection />
      <KyrgyzstanSection />
      <TestimonialsSection />
      <JobsSection />
      <CTASection />
    </div>
  );
}

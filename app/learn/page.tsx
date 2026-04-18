import Link from "next/link";
import { BookOpen, Brain, MessageSquare, ArrowRight, Sparkles } from "lucide-react";

const tools = [
  {
    href: "/learn/homework",
    icon: BookOpen,
    title: "Homework Helper",
    description: "Paste any homework question and get step-by-step explanations, concept breakdowns, and study tips tailored to your level.",
    cta: "Get Help Now",
    tag: "Most Used",
  },
  {
    href: "/learn/quiz",
    icon: Brain,
    title: "Quiz Generator",
    description: "Generate custom quizzes on any topic. Choose difficulty, number of questions, and question types. Great for exam prep.",
    cta: "Generate Quiz",
    tag: "New",
  },
  {
    href: "/learn/tutor",
    icon: MessageSquare,
    title: "AI Tutor",
    description: "Chat with your personal AI tutor anytime. Ask anything — from calculus to career advice. It learns your style.",
    cta: "Start Chatting",
    tag: "Popular",
  },
];

export default function LearnPage() {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="relative py-20 px-5 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, color-mix(in srgb, var(--brand) 15%, transparent), transparent)" }} />
        <div className="relative max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 glass border border-[var(--c-border)] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
            style={{ color: "var(--brand-light)" }}>
            <Sparkles className="w-3.5 h-3.5" /> AI-Powered Learning
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4" style={{ color: "var(--txt)" }}>
            Learning Hub
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: "var(--txt-muted)" }}>
            Free AI tools to help you study smarter, prepare for interviews, and grow your skills.
          </p>
        </div>
      </section>

      {/* Tool cards */}
      <div className="max-w-5xl mx-auto px-5 pb-20 grid md:grid-cols-3 gap-5">
        {tools.map((tool) => (
          <div key={tool.href} className="glass rounded-2xl p-6 card-hover flex flex-col">
            <div className="flex items-start justify-between mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg"
                style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 6px 20px -4px var(--brand-glow)" }}>
                <tool.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full glass"
                style={{ color: "var(--brand-light)", border: "1px solid color-mix(in srgb, var(--brand) 30%, transparent)" }}>
                {tool.tag}
              </span>
            </div>
            <h2 className="font-bold text-lg mb-2" style={{ color: "var(--txt)" }}>{tool.title}</h2>
            <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--txt-muted)" }}>{tool.description}</p>
            <Link href={tool.href}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
              style={{ color: "var(--brand-light)" }}>
              {tool.cta} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

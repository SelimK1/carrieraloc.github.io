"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { X, Zap, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeSwitcher } from "@/components/ui/theme-switcher-1";

const navLinks = [
  { href: "/jobs",              label: "FIND JOBS" },
  { href: "/learn",             label: "LEARN"     },
  { href: "/shop",              label: "SHOP"       },
  { href: "/profile/alex-chen", label: "PROFILE"   },
];

const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  left: ((i * 137.508) % 100).toFixed(2),
  top:  ((i * 97.3)    % 100).toFixed(2),
  opacity: (0.1 + (i % 5) * 0.08).toFixed(2),
  size: i % 7 === 0 ? 2 : 1,
}));

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── Slim top bar: logo + theme toggle + hamburger ── */}
      <nav className="sticky top-0 z-50 glass border-b border-[var(--c-border)]">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-xl">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shadow-lg"
              style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))" }}>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="gradient-text">Carrierra</span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Theme toggle — always visible */}
            <ThemeSwitcher />

            {/* Hamburger */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="group p-2 -mr-1 flex flex-col gap-[5px] text-[var(--txt-muted)] hover:text-[var(--txt)] transition-colors"
            >
              <span className="block w-6 h-[1.5px] bg-current transition-all" />
              <span className="block w-4 h-[1.5px] bg-current transition-all group-hover:w-6" />
              <span className="block w-6 h-[1.5px] bg-current transition-all" />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Nothing-style fullscreen menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="fullscreen-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] flex flex-col overflow-hidden"
            style={{ background: "#060606" }}
          >
            {/* Stars (dark only, always shown inside the menu) */}
            <div className="absolute inset-0 pointer-events-none">
              {STARS.map((s) => (
                <span key={s.id} className="absolute rounded-full bg-white"
                  style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, opacity: s.opacity }} />
              ))}
            </div>

            {/* Accent glow blobs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-10"
              style={{ background: "var(--brand)" }} />
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-[100px] pointer-events-none opacity-8"
              style={{ background: "var(--brand-light)" }} />

            {/* Header row */}
            <div className="relative z-10 flex justify-between items-center px-6 h-16 border-b border-white/5 flex-shrink-0">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 font-bold text-xl">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))" }}>
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="gradient-text">Carrierra</span>
              </Link>
              <button onClick={() => setOpen(false)} aria-label="Close menu"
                className="p-2 text-white/40 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* ── Main nav links — large centered, no bottom strip ── */}
            <div className="relative z-10 flex-1 flex flex-col justify-center items-center gap-0 px-6">
              {navLinks.map((link, i) => (
                <motion.div key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.07, duration: 0.38, ease: "easeOut" }}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-0 text-5xl md:text-7xl font-black tracking-[0.1em] text-white/70 hover:text-white transition-colors duration-200 py-2 select-none"
                  >
                    <motion.span
                      className="overflow-hidden inline-flex"
                      initial={{ width: 0, opacity: 0 }}
                      whileHover={{ width: "auto", opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-10 h-10 flex-shrink-0" style={{ color: "var(--brand)" }} />
                    </motion.span>
                    <span
                      className="transition-all duration-200"
                      style={{
                        backgroundImage: "linear-gradient(90deg, var(--brand), var(--brand-light))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0,
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0"; }}
                    />
                    <span className="group-hover:opacity-0 group-hover:absolute">{link.label}</span>
                    <span className="hidden group-hover:inline"
                      style={{
                        backgroundImage: "linear-gradient(90deg, var(--brand), var(--brand-light))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}>
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom: only theme switcher */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative z-10 flex justify-center pb-8 flex-shrink-0"
            >
              <ThemeSwitcher />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

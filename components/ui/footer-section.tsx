'use client';
import React from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, Zap } from 'lucide-react';
import Link from 'next/link';

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: 'Platform',
    links: [
      { title: 'Find Jobs', href: '/jobs' },
      { title: 'Learning Hub', href: '/learn' },
      { title: 'Shop', href: '/shop' },
      { title: 'Post a Job', href: '/jobs' },
    ],
  },
  {
    label: 'Company',
    links: [
      { title: 'About Us', href: '/' },
      { title: 'Blog', href: '/' },
      { title: 'Privacy Policy', href: '/' },
      { title: 'Terms of Service', href: '/' },
    ],
  },
  {
    label: 'Resources',
    links: [
      { title: 'Help Center', href: '/' },
      { title: 'Changelog', href: '/' },
      { title: 'Brand Kit', href: '/' },
      { title: 'Careers', href: '/' },
    ],
  },
  {
    label: 'Social',
    links: [
      { title: 'Instagram', href: '#', icon: InstagramIcon },
      { title: 'LinkedIn', href: '#', icon: LinkedinIcon },
      { title: 'YouTube', href: '#', icon: YoutubeIcon },
      { title: 'Facebook', href: '#', icon: FacebookIcon },
    ],
  },
];

export function FooterSection() {
  return (
    <footer className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center border-t border-white/5 px-6 py-14 lg:py-18 mt-0">
      <div className="absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-px rounded-full blur bg-indigo-500/30" />

      <div className="grid w-full gap-10 xl:grid-cols-3 xl:gap-8">
        <AnimatedContainer className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">Carrierra</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
            Connecting students with meaningful internship opportunities worldwide. Powered by AI.
          </p>
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Carrierra. All rights reserved.
          </p>
        </AnimatedContainer>

        <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.08}>
              <div>
                <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">{section.label}</h3>
                <ul className="text-slate-500 space-y-2.5 text-sm">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <Link
                        href={link.href}
                        className="hover:text-white inline-flex items-center gap-1.5 transition-colors duration-200"
                      >
                        {link.icon && <link.icon className="w-3.5 h-3.5" />}
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </footer>
  );
}

type ViewAnimationProps = {
  delay?: number;
  className?: ComponentProps<typeof motion.div>['className'];
  children: ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <>{children}</>;
  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.7 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

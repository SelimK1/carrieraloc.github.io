import Link from "next/link";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 font-bold text-lg mb-4">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="gradient-text">Carrierra</span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            Connecting students with meaningful internship opportunities worldwide.
          </p>
        </div>
        <div>
          <p className="text-white font-semibold mb-4 text-sm">Platform</p>
          <div className="flex flex-col gap-3 text-sm text-slate-500">
            <Link href="/jobs" className="hover:text-white transition-colors">Find Jobs</Link>
            <Link href="/learn" className="hover:text-white transition-colors">Learning Hub</Link>
            <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
          </div>
        </div>
        <div>
          <p className="text-white font-semibold mb-4 text-sm">Company</p>
          <div className="flex flex-col gap-3 text-sm text-slate-500">
            <Link href="/" className="hover:text-white transition-colors">About</Link>
            <Link href="/" className="hover:text-white transition-colors">Blog</Link>
            <Link href="/" className="hover:text-white transition-colors">Careers</Link>
          </div>
        </div>
        <div>
          <p className="text-white font-semibold mb-4 text-sm">Legal</p>
          <div className="flex flex-col gap-3 text-sm text-slate-500">
            <Link href="/" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pb-8 pt-4 border-t border-white/5 text-sm text-center text-slate-600">
        © 2026 Carrierra. All rights reserved.
      </div>
    </footer>
  );
}

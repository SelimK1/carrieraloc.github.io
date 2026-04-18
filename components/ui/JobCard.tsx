import Link from "next/link";
import { MapPin, Clock, DollarSign, Bookmark } from "lucide-react";
import { Job } from "@/lib/mock-data";

const typeColors: Record<string, string> = {
  Remote: "bg-emerald-950/60 text-emerald-400 border border-emerald-800/40",
  Hybrid: "bg-sky-950/60 text-sky-400 border border-sky-800/40",
  "On-site": "bg-amber-950/60 text-amber-400 border border-amber-800/40",
};

const industryColors: Record<string, string> = {
  Tech: "bg-indigo-950/60 text-indigo-400 border border-indigo-800/40",
  Finance: "bg-yellow-950/60 text-yellow-400 border border-yellow-800/40",
  NGO: "bg-emerald-950/60 text-emerald-400 border border-emerald-800/40",
  Healthcare: "bg-rose-950/60 text-rose-400 border border-rose-800/40",
  Media: "bg-pink-950/60 text-pink-400 border border-pink-800/40",
};

export default function JobCard({ job }: { job: Job }) {
  return (
    <div className="glass rounded-xl p-5 card-hover flex flex-col gap-3 h-full">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg"
          style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 4px 16px -4px var(--brand-glow)" }}>
          {job.company.charAt(0)}
        </div>
        <button aria-label="Save job" className="p-1 transition-colors" style={{ color: "var(--txt-muted)" }}>
          <Bookmark className="w-4 h-4" />
        </button>
      </div>

      <div>
        <h3 className="font-semibold text-sm leading-snug" style={{ color: "var(--txt)" }}>{job.title}</h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--txt-muted)" }}>{job.company}</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[job.type]}`}>{job.type}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${industryColors[job.industry]}`}>{job.industry}</span>
        {!job.isPaid && (
          <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-slate-900/60 text-slate-500 border border-slate-800/40">Unpaid</span>
        )}
      </div>

      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{job.description}</p>

      <div className="flex items-center gap-3 text-xs text-slate-600 mt-auto">
        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.duration}</span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
          <DollarSign className="w-3 h-3" />{job.salary}
        </span>
        <Link href={`/jobs/${job.id}`} className="btn-accent text-xs text-white px-3 py-1.5 rounded-lg font-medium">
          Apply Now
        </Link>
      </div>
    </div>
  );
}

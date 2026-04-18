"use client";
import { useState } from "react";
import { jobs } from "@/lib/mock-data";
import JobCard from "@/components/ui/JobCard";
import { Search, SlidersHorizontal } from "lucide-react";

const industries = ["All", "Tech", "Finance", "NGO", "Healthcare", "Media"];
const durations  = ["All", "1-3 months", "3-6 months", "6-12 months"];
const types      = ["Remote", "Hybrid", "On-site"];

const inputCls  = "w-full rounded-lg px-3 py-2 text-sm focus:outline-none transition-colors";
const inputStyle = { background: "var(--bg-raised)", color: "var(--txt)", border: "1px solid var(--c-border)" };

export default function JobsPage() {
  const [search,        setSearch]        = useState("");
  const [industry,      setIndustry]      = useState("All");
  const [duration,      setDuration]      = useState("All");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [sort,          setSort]          = useState("newest");

  const filtered = jobs.filter((j) => {
    const matchSearch   = j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase());
    const matchIndustry = industry === "All" || j.industry === industry;
    const matchDuration = duration === "All" || j.duration === duration;
    const matchType     = selectedTypes.length === 0 || selectedTypes.includes(j.type);
    return matchSearch && matchIndustry && matchDuration && matchType;
  });

  const toggleType = (t: string) =>
    setSelectedTypes((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);

  return (
    <div className="max-w-7xl mx-auto px-5 py-10" style={{ background: "var(--bg)" }}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold" style={{ color: "var(--txt)" }}>Find Internships</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--txt-muted)" }}>Browse {jobs.length} curated opportunities</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="glass rounded-2xl p-5 sticky top-20">
            <div className="flex items-center gap-2 mb-5 font-semibold" style={{ color: "var(--txt)" }}>
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--txt-muted)" }} />
              <input className={`${inputCls} pl-9`} style={inputStyle}
                placeholder="Search jobs…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            {/* Industry */}
            <div className="mb-4">
              <label className="block text-xs font-semibold mb-2" style={{ color: "var(--txt-muted)" }}>Industry</label>
              <select className={inputCls} style={inputStyle} value={industry} onChange={(e) => setIndustry(e.target.value)}>
                {industries.map((i) => <option key={i}>{i}</option>)}
              </select>
            </div>

            {/* Duration */}
            <div className="mb-4">
              <label className="block text-xs font-semibold mb-2" style={{ color: "var(--txt-muted)" }}>Duration</label>
              <select className={inputCls} style={inputStyle} value={duration} onChange={(e) => setDuration(e.target.value)}>
                {durations.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>

            {/* Type */}
            <div className="mb-5">
              <label className="block text-xs font-semibold mb-2" style={{ color: "var(--txt-muted)" }}>Job Type</label>
              <div className="flex flex-col gap-2.5">
                {types.map((t) => (
                  <label key={t} className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: "var(--txt)" }}>
                    <input type="checkbox" checked={selectedTypes.includes(t)} onChange={() => toggleType(t)}
                      className="rounded" style={{ accentColor: "var(--brand)" }} />
                    {t}
                  </label>
                ))}
              </div>
            </div>

            <button onClick={() => { setSearch(""); setIndustry("All"); setDuration("All"); setSelectedTypes([]); }}
              className="w-full rounded-lg py-2 text-sm transition-colors glass"
              style={{ color: "var(--txt-muted)" }}>
              Clear Filters
            </button>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm" style={{ color: "var(--txt-muted)" }}>
              <span className="font-semibold" style={{ color: "var(--txt)" }}>{filtered.length}</span> jobs found
            </p>
            <select className="rounded-lg px-3 py-1.5 text-sm focus:outline-none glass"
              style={{ color: "var(--txt)", border: "1px solid var(--c-border)", background: "var(--bg-raised)" }}
              value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="salary">Salary</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20" style={{ color: "var(--txt-muted)" }}>
              <p className="text-lg font-medium mb-2">No jobs found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

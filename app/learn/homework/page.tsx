"use client";
import { useState } from "react";
import { BookOpen, Copy, RefreshCw, Loader2 } from "lucide-react";

const subjects = ["Math", "Science", "History", "English", "Computer Science", "Other"];
const grades = ["Middle School", "High School", "University"];
const helpTypes = [
  { value: "explain", label: "Explain concept" },
  { value: "steps",   label: "Step-by-step"    },
  { value: "check",   label: "Check my work"   },
];

const inputCls = `w-full rounded-xl px-3 py-2.5 text-sm focus:outline-none transition-colors`;
const inputStyle = {
  background: "var(--bg-raised)",
  color: "var(--txt)",
  border: "1px solid var(--c-border)",
};

export default function HomeworkPage() {
  const [question,  setQuestion]  = useState("");
  const [subject,   setSubject]   = useState("Math");
  const [grade,     setGrade]     = useState("High School");
  const [helpType,  setHelpType]  = useState("steps");
  const [answer,    setAnswer]    = useState("");
  const [loading,   setLoading]   = useState(false);
  const [followUp,  setFollowUp]  = useState("");
  const [copied,    setCopied]    = useState(false);

  async function getHelp(extra?: string) {
    const q = extra ? `${question}\n\nFollow-up: ${extra}` : question;
    if (!q.trim()) return;
    setLoading(true); setAnswer("");
    try {
      const res = await fetch("/api/ai/homework", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, subject, gradeLevel: grade, helpType }),
      });
      const data = await res.json();
      setAnswer(data.answer || data.error || "No response received.");
    } catch {
      setAnswer("Our AI tutor is taking a short break. Please try again in a moment.");
    } finally { setLoading(false); }
  }

  function copy() {
    navigator.clipboard.writeText(answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-10" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-lg"
          style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 6px 20px -4px var(--brand-glow)" }}>
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--txt)" }}>Homework Helper</h1>
          <p className="text-sm" style={{ color: "var(--txt-muted)" }}>Get step-by-step explanations for any problem</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Input panel */}
        <div className="glass rounded-2xl p-6 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--txt-muted)" }}>Your Question or Problem</label>
            <textarea className={inputCls} style={inputStyle} rows={6}
              placeholder="Paste your homework question here..."
              value={question} onChange={(e) => setQuestion(e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--txt-muted)" }}>Subject</label>
              <select className={inputCls} style={inputStyle} value={subject} onChange={(e) => setSubject(e.target.value)}>
                {subjects.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--txt-muted)" }}>Grade Level</label>
              <select className={inputCls} style={inputStyle} value={grade} onChange={(e) => setGrade(e.target.value)}>
                {grades.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--txt-muted)" }}>I need help to…</label>
            <div className="flex gap-2">
              {helpTypes.map((h) => (
                <button key={h.value} onClick={() => setHelpType(h.value)}
                  className="flex-1 text-xs py-2 px-2 rounded-lg border font-medium transition-colors"
                  style={helpType === h.value
                    ? { background: "var(--brand)", color: "#fff", borderColor: "var(--brand)" }
                    : { background: "var(--bg-raised)", color: "var(--txt-muted)", borderColor: "var(--c-border)" }}>
                  {h.label}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => getHelp()} disabled={loading || !question.trim()}
            className="btn-accent disabled:opacity-40 text-white rounded-xl py-3 font-semibold text-sm flex items-center justify-center gap-2">
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Thinking...</> : "Get Help"}
          </button>
        </div>

        {/* Output panel */}
        <div className="glass rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold" style={{ color: "var(--txt)" }}>AI Response</p>
            {answer && (
              <button onClick={copy} className="flex items-center gap-1 text-xs transition-colors" style={{ color: "var(--txt-muted)" }}>
                <Copy className="w-3.5 h-3.5" />{copied ? "Copied!" : "Copy"}
              </button>
            )}
          </div>

          <div className="flex-1 min-h-[200px] rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap"
            style={{ background: "var(--bg-raised)", color: answer ? "var(--txt)" : "var(--txt-muted)" }}>
            {loading ? (
              <div className="space-y-2 animate-pulse">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-3 rounded" style={{ width: `${70 + i * 5}%`, background: "var(--c-border)" }} />
                ))}
              </div>
            ) : answer || "Your answer will appear here..."}
          </div>

          {answer && (
            <>
              <div className="flex gap-2">
                <input className={`flex-1 ${inputCls}`} style={inputStyle}
                  placeholder="Ask a follow-up question..."
                  value={followUp} onChange={(e) => setFollowUp(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && followUp.trim()) { getHelp(followUp); setFollowUp(""); } }} />
                <button onClick={() => { getHelp(followUp); setFollowUp(""); }} disabled={!followUp.trim()}
                  className="btn-accent text-white px-4 rounded-lg text-sm disabled:opacity-40">
                  Ask
                </button>
              </div>
              <button onClick={() => { setAnswer(""); setQuestion(""); }}
                className="flex items-center gap-1 text-xs transition-colors" style={{ color: "var(--txt-muted)" }}>
                <RefreshCw className="w-3 h-3" /> Start Over
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

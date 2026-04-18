"use client";
import { useState } from "react";
import { Brain, Loader2, CheckCircle, XCircle, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  id: number;
  question: string;
  type: "multiple_choice" | "true_false" | "short_answer";
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

const inputCls = "w-full rounded-xl px-3 py-2.5 text-sm focus:outline-none transition-colors";
const inputStyle = { background: "var(--bg-raised)", color: "var(--txt)", border: "1px solid var(--c-border)" };

export default function QuizPage() {
  const [topic,       setTopic]       = useState("");
  const [numQ,        setNumQ]        = useState(5);
  const [difficulty,  setDifficulty]  = useState("Medium");
  const [loading,     setLoading]     = useState(false);
  const [questions,   setQuestions]   = useState<Question[]>([]);
  const [current,     setCurrent]     = useState(0);
  const [answers,     setAnswers]     = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [shortInput,  setShortInput]  = useState("");

  async function generate() {
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, numQuestions: numQ, difficulty, questionTypes: ["multiple_choice", "true_false"] }),
      });
      const data = await res.json();
      setQuestions(data.questions || []);
      setCurrent(0); setAnswers({}); setShowResults(false);
    } catch { alert("Quiz generation failed. Please try again."); }
    finally { setLoading(false); }
  }

  function answer(a: string) { setAnswers((prev) => ({ ...prev, [questions[current].id]: a })); }
  function next() {
    if (current < questions.length - 1) { setCurrent((c) => c + 1); setShortInput(""); }
    else setShowResults(true);
  }

  const score = questions.filter((q) => answers[q.id]?.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim()).length;
  const q = questions[current];

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" style={{ background: "var(--bg)" }}>
      <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--brand)" }} />
      <p style={{ color: "var(--txt-muted)" }}>Generating your quiz on "{topic}"…</p>
    </div>
  );

  if (questions.length === 0) return (
    <div className="max-w-xl mx-auto px-5 py-16" style={{ background: "var(--bg)" }}>
      <div className="glass rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 6px 20px -4px var(--brand-glow)" }}>
            <Brain className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--txt)" }}>Quiz Generator</h1>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--txt-muted)" }}>Quiz Topic</label>
            <input className={inputCls} style={inputStyle}
              placeholder="e.g. World War II, Calculus, Python basics…"
              value={topic} onChange={(e) => setTopic(e.target.value)} />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--txt-muted)" }}>
              Questions: <span style={{ color: "var(--brand-light)" }}>{numQ}</span>
            </label>
            <input type="range" min={3} max={10} value={numQ} onChange={(e) => setNumQ(Number(e.target.value))}
              className="w-full" style={{ accentColor: "var(--brand)" }} />
            <div className="flex justify-between text-xs mt-0.5" style={{ color: "var(--txt-muted)" }}><span>3</span><span>10</span></div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--txt-muted)" }}>Difficulty</label>
            <div className="flex gap-2">
              {["Easy", "Medium", "Hard"].map((d) => (
                <button key={d} onClick={() => setDifficulty(d)}
                  className="flex-1 py-2 rounded-lg text-sm border font-medium transition-colors"
                  style={difficulty === d
                    ? { background: "var(--brand)", color: "#fff", borderColor: "var(--brand)" }
                    : { background: "var(--bg-raised)", color: "var(--txt-muted)", borderColor: "var(--c-border)" }}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button onClick={generate} disabled={!topic.trim()}
            className="btn-accent disabled:opacity-40 text-white rounded-xl py-3 font-semibold mt-2">
            Generate Quiz
          </button>
        </div>
      </div>
    </div>
  );

  if (showResults) return (
    <div className="max-w-xl mx-auto px-5 py-16" style={{ background: "var(--bg)" }}>
      <div className="glass rounded-2xl p-8 text-center">
        <div className="text-5xl mb-4">{score / questions.length >= 0.7 ? "🎉" : "📚"}</div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--txt)" }}>Quiz Complete!</h2>
        <p className="text-5xl font-bold my-4" style={{ color: "var(--brand)" }}>
          {score}<span className="text-2xl" style={{ color: "var(--txt-muted)" }}>/{questions.length}</span>
        </p>
        <p className="mb-6" style={{ color: "var(--txt-muted)" }}>
          {score / questions.length >= 0.7 ? "Great job! Keep it up." : "Keep practicing — you're getting there!"}
        </p>

        <div className="flex flex-col gap-3 text-left mb-6">
          {questions.map((q) => {
            const correct = answers[q.id]?.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim();
            return (
              <div key={q.id} className="p-3 rounded-xl border text-sm"
                style={{
                  background: correct ? "color-mix(in srgb, #22c55e 10%, var(--bg-raised))" : "color-mix(in srgb, var(--brand) 10%, var(--bg-raised))",
                  borderColor: correct ? "#22c55e40" : "color-mix(in srgb, var(--brand) 30%, transparent)",
                }}>
                <div className="flex gap-2 items-start">
                  {correct
                    ? <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--brand)" }} />}
                  <div>
                    <p className="font-medium" style={{ color: "var(--txt)" }}>{q.question}</p>
                    {!correct && <p className="text-green-500 text-xs mt-1">Correct: {q.correctAnswer}</p>}
                    <p className="text-xs mt-1" style={{ color: "var(--txt-muted)" }}>{q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-3">
          <button onClick={() => { setCurrent(0); setAnswers({}); setShowResults(false); }}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-colors glass"
            style={{ color: "var(--txt)" }}>
            <RotateCcw className="w-4 h-4" /> Retake
          </button>
          <button onClick={() => setQuestions([])}
            className="btn-accent flex-1 text-white py-2.5 rounded-xl text-sm font-semibold">
            New Quiz
          </button>
        </div>
      </div>
    </div>
  );

  const selected = answers[q.id];

  return (
    <div className="max-w-xl mx-auto px-5 py-16" style={{ background: "var(--bg)" }}>
      {/* Progress */}
      <div className="mb-5">
        <div className="flex justify-between text-xs mb-1" style={{ color: "var(--txt-muted)" }}>
          <span>Question {current + 1} of {questions.length}</span>
          <span>{Math.round((current / questions.length) * 100)}% complete</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--c-border)" }}>
          <div className="h-full rounded-full transition-all" style={{ width: `${(current / questions.length) * 100}%`, background: "var(--brand)" }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
          className="glass rounded-2xl p-6">
          <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--brand-light)" }}>
            {q.type.replace("_", " ")}
          </span>
          <p className="font-semibold text-lg mt-2 mb-6 leading-snug" style={{ color: "var(--txt)" }}>{q.question}</p>

          {q.type === "multiple_choice" && q.options && (
            <div className="flex flex-col gap-2">
              {q.options.map((opt) => (
                <button key={opt} onClick={() => answer(opt)}
                  className="text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all"
                  style={selected === opt
                    ? { background: "var(--brand)", color: "#fff", borderColor: "var(--brand)" }
                    : { background: "var(--bg-raised)", color: "var(--txt)", borderColor: "var(--c-border)" }}>
                  {opt}
                </button>
              ))}
            </div>
          )}

          {q.type === "true_false" && (
            <div className="flex gap-3">
              {["True", "False"].map((opt) => (
                <button key={opt} onClick={() => answer(opt)}
                  className="flex-1 py-3 rounded-xl border font-semibold transition-all"
                  style={selected === opt
                    ? { background: "var(--brand)", color: "#fff", borderColor: "var(--brand)" }
                    : { background: "var(--bg-raised)", color: "var(--txt)", borderColor: "var(--c-border)" }}>
                  {opt}
                </button>
              ))}
            </div>
          )}

          {q.type === "short_answer" && (
            <input className={inputCls} style={inputStyle}
              placeholder="Type your answer…"
              value={shortInput}
              onChange={(e) => { setShortInput(e.target.value); answer(e.target.value); }} />
          )}

          <button onClick={next} disabled={!selected && !shortInput}
            className="mt-6 w-full btn-accent disabled:opacity-40 text-white py-3 rounded-xl font-semibold">
            {current < questions.length - 1 ? "Next Question" : "See Results"}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

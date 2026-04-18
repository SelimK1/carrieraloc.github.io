"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Trash2, Plus } from "lucide-react";

interface Message { role: "user" | "assistant"; content: string; }

const starters = [
  { label: "Help me with Math",  prompt: "I need help understanding calculus concepts." },
  { label: "Explain Biology",    prompt: "Can you explain how DNA replication works?" },
  { label: "Practice English",   prompt: "Help me improve my essay writing skills." },
  { label: "Computer Science",   prompt: "Explain the difference between arrays and linked lists." },
];

const INITIAL: Message = { role: "assistant", content: "Hi! I'm your AI tutor. What would you like to learn today? I can help with any subject — math, science, history, coding, or anything else on your mind." };

export default function TutorPage() {
  const [messages, setMessages] = useState<Message[]>([INITIAL]);
  const [input,   setInput]     = useState("");
  const [loading, setLoading]   = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send(text?: string) {
    const msg = text || input;
    if (!msg.trim()) return;
    const updated: Message[] = [...messages, { role: "user", content: msg }];
    setMessages(updated); setInput(""); setLoading(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });
      const data = await res.json();
      setMessages([...updated, { role: "assistant", content: data.content || "Sorry, I couldn't respond right now." }]);
    } catch {
      setMessages([...updated, { role: "assistant", content: "Our AI tutor is taking a short break. Please try again." }]);
    } finally { setLoading(false); }
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-6 flex flex-col" style={{ height: "calc(100vh - 80px)", background: "var(--bg)" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-light))", boxShadow: "0 4px 16px -4px var(--brand-glow)" }}>
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold" style={{ color: "var(--txt)" }}>AI Tutor</h1>
            <p className="text-xs text-green-500 font-medium">● Online</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={() => setMessages([INITIAL])} aria-label="New chat"
            className="p-2 rounded-lg transition-colors glass" style={{ color: "var(--txt-muted)" }}>
            <Plus className="w-4 h-4" />
          </button>
          <button onClick={() => setMessages([])} aria-label="Clear chat"
            className="p-2 rounded-lg transition-colors glass" style={{ color: "var(--txt-muted)" }}>
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick starters */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {starters.map((s) => (
            <button key={s.label} onClick={() => send(s.prompt)}
              className="text-xs px-3 py-1.5 rounded-full glass font-medium transition-colors"
              style={{ color: "var(--brand-light)", border: "1px solid color-mix(in srgb, var(--brand) 30%, transparent)" }}>
              {s.label}
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 glass">
              {m.role === "assistant"
                ? <Bot className="w-4 h-4" style={{ color: "var(--brand-light)" }} />
                : <User className="w-4 h-4" style={{ color: "var(--txt-muted)" }} />}
            </div>
            <div className="max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap"
              style={m.role === "assistant"
                ? { background: "var(--bg-raised)", color: "var(--txt)", border: "1px solid var(--c-border)" }
                : { background: "var(--brand)", color: "#fff" }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center glass">
              <Bot className="w-4 h-4" style={{ color: "var(--brand-light)" }} />
            </div>
            <div className="px-4 py-3 rounded-2xl flex gap-1 items-center glass">
              {[0,1,2].map((i) => (
                <span key={i} className="w-2 h-2 rounded-full animate-bounce"
                  style={{ background: "var(--brand)", animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-3 rounded-2xl p-3 glass">
        <textarea
          className="flex-1 text-sm focus:outline-none resize-none max-h-32 leading-relaxed bg-transparent"
          style={{ color: "var(--txt)" }}
          rows={1}
          placeholder="Ask anything…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
        />
        <button onClick={() => send()} disabled={loading || !input.trim()} aria-label="Send message"
          className="btn-accent disabled:opacity-40 text-white w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

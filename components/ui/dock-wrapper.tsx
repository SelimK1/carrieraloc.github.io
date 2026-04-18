"use client";
import { MessageDock, Character } from "@/components/ui/message-dock";

const contacts: Character[] = [
  { emoji: "💬", name: "Messages", online: false },
  {
    emoji: "👩‍💼",
    name: "Sarah M.",
    online: true,
    backgroundColor: "bg-indigo-500",
    gradientColors: "#818cf8, #312e81",
  },
  {
    emoji: "🧑‍💻",
    name: "Alex K.",
    online: true,
    backgroundColor: "bg-violet-500",
    gradientColors: "#a78bfa, #2e1065",
  },
  {
    emoji: "👨‍🎓",
    name: "Jordan T.",
    online: false,
    backgroundColor: "bg-sky-500",
    gradientColors: "#38bdf8, #0c4a6e",
  },
  {
    emoji: "🤖",
    name: "AI Tutor",
    online: true,
    backgroundColor: "bg-emerald-500",
    gradientColors: "#34d399, #064e3b",
  },
];

export function DockWrapper() {
  return (
    <MessageDock
      characters={contacts}
      theme="dark"
      placeholder={(name) => `Message ${name}...`}
      expandedWidth={420}
      enableAnimations
      closeOnSend
      autoFocus
    />
  );
}

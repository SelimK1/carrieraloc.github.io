"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";

export interface Character {
  id?: string | number;
  emoji: string;
  name: string;
  online: boolean;
  backgroundColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  gradientColors?: string;
  avatar?: string;
}

export interface MessageDockProps {
  characters?: Character[];
  onMessageSend?: (message: string, character: Character, characterIndex: number) => void;
  onCharacterSelect?: (character: Character, characterIndex: number) => void;
  onDockToggle?: (isExpanded: boolean) => void;
  className?: string;
  expandedWidth?: number;
  position?: "bottom" | "top";
  showSparkleButton?: boolean;
  showMenuButton?: boolean;
  enableAnimations?: boolean;
  animationDuration?: number;
  placeholder?: (characterName: string) => string;
  theme?: "light" | "dark" | "auto";
  autoFocus?: boolean;
  closeOnClickOutside?: boolean;
  closeOnEscape?: boolean;
  closeOnSend?: boolean;
}

const defaultCharacters: Character[] = [
  { emoji: "✨", name: "Sparkle", online: false },
  { emoji: "🧙‍♂️", name: "Wizard", online: true, backgroundColor: "bg-green-300", gradientColors: "#86efac, #dcfce7" },
  { emoji: "🦄", name: "Unicorn", online: true, backgroundColor: "bg-purple-300", gradientColors: "#c084fc, #f3e8ff" },
  { emoji: "🐵", name: "Monkey", online: true, backgroundColor: "bg-yellow-300", gradientColors: "#fde047, #fefce8" },
  { emoji: "🤖", name: "Robot", online: false, backgroundColor: "bg-red-300", gradientColors: "#fca5a5, #fef2f2" },
];

const getGradientColors = (character: Character) => character.gradientColors || "#86efac, #dcfce7";

export function MessageDock({
  characters = defaultCharacters,
  onMessageSend,
  onCharacterSelect,
  onDockToggle,
  className,
  expandedWidth = 448,
  position = "bottom",
  showSparkleButton = true,
  showMenuButton = true,
  enableAnimations = true,
  animationDuration = 1,
  placeholder = (name: string) => `Message ${name}...`,
  theme = "light",
  autoFocus = true,
  closeOnClickOutside = true,
  closeOnEscape = true,
  closeOnSend = true,
}: MessageDockProps) {
  const shouldReduceMotion = useReducedMotion();
  const [expandedCharacter, setExpandedCharacter] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const dockRef = useRef<HTMLDivElement>(null);
  const [collapsedWidth, setCollapsedWidth] = useState<number>(266);
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    if (dockRef.current && !hasInitialized) {
      const width = dockRef.current.offsetWidth;
      if (width > 0) {
        setCollapsedWidth(width);
        setHasInitialized(true);
      }
    }
  }, [hasInitialized]);

  useEffect(() => {
    if (!closeOnClickOutside) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        setExpandedCharacter(null);
        setMessageInput("");
        onDockToggle?.(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeOnClickOutside, onDockToggle]);

  const containerVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 30, mass: 0.8, staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const hoverAnimation = shouldReduceMotion
    ? { scale: 1.02 }
    : { scale: 1.05, y: -8, transition: { type: "spring", stiffness: 400, damping: 25 } };

  const handleCharacterClick = (index: number) => {
    const character = characters[index];
    if (expandedCharacter === index) {
      setExpandedCharacter(null);
      setMessageInput("");
      onDockToggle?.(false);
      return;
    }
    setExpandedCharacter(index);
    onCharacterSelect?.(character, index);
    onDockToggle?.(true);
  };

  const handleSendMessage = () => {
    if (messageInput.trim() && expandedCharacter !== null) {
      const character = characters[expandedCharacter];
      onMessageSend?.(messageInput, character, expandedCharacter);
      setMessageInput("");
      if (closeOnSend) {
        setExpandedCharacter(null);
        onDockToggle?.(false);
      }
    }
  };

  const selectedCharacter = expandedCharacter !== null ? characters[expandedCharacter] : null;
  const isExpanded = expandedCharacter !== null;
  const positionClasses = position === "top" ? "fixed left-1/2 top-6 z-50 -translate-x-1/2" : "fixed bottom-6 left-1/2 z-50 -translate-x-1/2";

  return (
    <motion.div ref={dockRef} className={cn(positionClasses, className)} initial={enableAnimations ? "hidden" : "visible"} animate="visible" variants={enableAnimations ? containerVariants : {}}>
      <motion.div
        className="rounded-full border border-white/10 px-4 py-2 shadow-2xl shadow-black/60"
        animate={{
          width: isExpanded ? expandedWidth : collapsedWidth,
          background: isExpanded && selectedCharacter ? `linear-gradient(to right, ${getGradientColors(selectedCharacter)})` : theme === "dark" ? "rgba(13,15,30,0.95)" : "#ffffff",
        }}
        transition={enableAnimations ? { type: "spring", stiffness: isExpanded ? 300 : 500, damping: isExpanded ? 30 : 35, mass: isExpanded ? 0.8 : 0.6, background: { duration: 0.2 * animationDuration } } : { duration: 0 }}
      >
        <div className="relative flex items-center gap-2">
          {showSparkleButton && (
            <motion.div className="flex items-center justify-center" animate={{ opacity: isExpanded ? 0 : 1, x: isExpanded ? -20 : 0, scale: isExpanded ? 0.8 : 1 }}>
              <motion.button className="flex h-12 w-12 cursor-pointer items-center justify-center" whileHover={!isExpanded ? { scale: 1.02, y: -2 } : undefined} whileTap={{ scale: 0.95 }} aria-label="Sparkle">
                <span className="text-2xl">✨</span>
              </motion.button>
            </motion.div>
          )}

          <motion.div className="-ml-2 mr-2 h-6 w-px bg-gray-300" animate={{ opacity: isExpanded ? 0 : 1, scaleY: isExpanded ? 0 : 1 }} />

          {characters.slice(1, -1).map((character, index) => {
            const actualIndex = index + 1;
            const isSelected = expandedCharacter === actualIndex;
            return (
              <motion.div
                key={character.name}
                className={cn("relative", isSelected && isExpanded && "absolute left-1 top-1 z-20")}
                style={{ width: isSelected && isExpanded ? 0 : "auto", minWidth: isSelected && isExpanded ? 0 : "auto", overflow: "visible" }}
                animate={{ opacity: isExpanded && !isSelected ? 0 : 1, y: isExpanded && !isSelected ? 60 : 0, scale: isExpanded && !isSelected ? 0.8 : 1 }}
              >
                <motion.button
                  className={cn("relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-xl", isSelected && isExpanded ? "bg-white/90" : character.backgroundColor)}
                  onClick={() => handleCharacterClick(actualIndex)}
                  whileHover={!isExpanded ? hoverAnimation : { scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Message ${character.name}`}
                >
                  <span className="text-2xl">{character.emoji}</span>
                  {character.online && <motion.div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" initial={{ scale: 0 }} animate={{ scale: isExpanded && !isSelected ? 0 : 1 }} />}
                </motion.button>
              </motion.div>
            );
          })}

          <AnimatePresence>
            {isExpanded && (
              <motion.input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSendMessage();
                  if (e.key === "Escape" && closeOnEscape) {
                    setExpandedCharacter(null);
                    setMessageInput("");
                    onDockToggle?.(false);
                  }
                }}
                placeholder={placeholder(selectedCharacter?.name || "")}
                className={cn("absolute left-14 right-0 z-50 w-[300px] border-none bg-transparent text-sm font-medium outline-none", theme === "dark" ? "text-gray-100 placeholder-gray-400" : "text-gray-700 placeholder-gray-600")}
                autoFocus={autoFocus}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
              />
            )}
          </AnimatePresence>

          <motion.div className="-mr-2 ml-2 h-6 w-px bg-gray-300" animate={{ opacity: isExpanded ? 0 : 1, scaleY: isExpanded ? 0 : 1 }} />

          {showMenuButton && (
            <motion.div className={cn("z-20 flex items-center justify-center", isExpanded && "absolute right-0")}>
              <AnimatePresence mode="wait">
                {!isExpanded ? (
                  <motion.button key="menu" className="flex h-12 w-12 cursor-pointer items-center justify-center" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.95 }} aria-label="Menu">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={theme === "dark" ? "text-gray-300" : "text-gray-600"}>
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                  </motion.button>
                ) : (
                  <motion.button
                    key="send"
                    onClick={handleSendMessage}
                    className="relative z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors hover:bg-white disabled:opacity-50"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    disabled={!messageInput.trim()}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={theme === "dark" ? "text-gray-300" : "text-gray-600"}>
                      <path d="m22 2-7 20-4-9-9-4z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

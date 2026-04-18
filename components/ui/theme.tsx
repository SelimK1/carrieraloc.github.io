"use client"

import React, { useEffect, useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion, AnimatePresence } from "framer-motion"
import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

export type Theme = "light" | "dark" | "system"
export type ThemeToggleVariant = "button" | "switch" | "tabs"
export type ThemeToggleSize = "sm" | "md" | "lg"

const themeIcons = { light: Sun, dark: Moon, system: Monitor }
const themeLabels = { light: "Light", dark: "Dark", system: "System" }

interface ThemeToggleProps {
  variant?: ThemeToggleVariant
  size?: ThemeToggleSize
  showLabel?: boolean
  themes?: Theme[]
  className?: string
}

export function Theme({
  variant = "button",
  size = "md",
  showLabel = false,
  themes = ["light", "dark", "system"],
  className,
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  const safeTheme = (themes.includes(theme as Theme) ? theme : "system") as Theme
  const iconSize = { sm: 14, md: 16, lg: 20 }[size]

  if (variant === "switch") {
    const isDark = safeTheme === "dark"
    return (
      <motion.button
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className={cn(
          "relative inline-flex items-center rounded-full border-2 transition-all duration-300",
          "border-white/10 dark:border-white/10 bg-white/10 dark:bg-white/5",
          size === "sm" ? "h-6 w-12" : size === "md" ? "h-7 w-14" : "h-8 w-16",
          className
        )}
        aria-label="Toggle theme"
      >
        <motion.div
          className={cn(
            "inline-flex items-center justify-center rounded-full shadow-lg",
            "bg-blue-500 dark:bg-red-600",
            size === "sm" ? "h-4 w-4" : size === "md" ? "h-5 w-5" : "h-6 w-6"
          )}
          animate={{ x: isDark ? (size === "sm" ? 26 : size === "md" ? 30 : 34) : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          <motion.div key={safeTheme} initial={{ rotate: -180, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.25 }}>
            {isDark
              ? <Moon size={size === "sm" ? 10 : 12} className="text-white" />
              : <Sun size={size === "sm" ? 10 : 12} className="text-white" />}
          </motion.div>
        </motion.div>
      </motion.button>
    )
  }

  if (variant === "tabs") {
    return (
      <Tabs value={safeTheme} onValueChange={setTheme} className={cn(className)}>
        <TabsList className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 dark:bg-black/20 p-1 gap-0.5">
          {themes.map((t) => {
            const Icon = themeIcons[t]
            const isSelected = safeTheme === t
            return (
              <TabsTrigger key={t} value={t}
                className={cn(
                  "relative inline-flex items-center justify-center gap-1 rounded-md font-medium transition-all text-slate-400",
                  "data-[state=active]:text-white dark:data-[state=active]:text-white",
                  "data-[state=active]:bg-blue-600 dark:data-[state=active]:bg-red-600",
                  size === "sm" ? "h-6 px-2 text-xs" : size === "md" ? "h-7 px-3 text-xs" : "h-8 px-4 text-sm",
                )}>
                <Icon size={iconSize} />
                {showLabel && <span>{themeLabels[t]}</span>}
              </TabsTrigger>
            )
          })}
        </TabsList>
      </Tabs>
    )
  }

  // button (default)
  const nextTheme = themes[(themes.indexOf(safeTheme) + 1) % themes.length]
  const Icon = themeIcons[safeTheme]
  return (
    <motion.button
      onClick={() => setTheme(nextTheme)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border transition-all duration-200",
        "border-white/10 bg-white/5 dark:bg-black/20 text-white",
        "hover:bg-white/10 dark:hover:bg-white/10",
        size === "sm" ? "h-8 px-2 text-xs" : size === "md" ? "h-9 px-3 text-sm" : "h-10 px-4 text-base",
        className
      )}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <motion.div key={safeTheme} initial={{ rotate: -180, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.25 }}>
        <Icon size={iconSize} />
      </motion.div>
      {showLabel && <span className="font-medium">{themeLabels[safeTheme]}</span>}
    </motion.button>
  )
}

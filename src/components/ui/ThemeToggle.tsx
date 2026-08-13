"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ui/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="
        group
        flex h-8 w-8
        items-center justify-center
        rounded-full
        border border-border
        bg-card
        text-text
        shadow-sm
        transition-all duration-300
        hover:bg-surface
        hover:text-primary
        hover:shadow-md
        active:scale-95
        focus:outline-none
        focus:ring-2
        focus:ring-primary/50
        focus:ring-offset-2
        focus:ring-offset-background
      "
    >
      {theme === "dark" ? (
        <Sun size={20} className="
            transition-transform duration-300
            group-hover:rotate-45
          "/>
      ) : (
        <Moon size={20} className="
            transition-transform duration-300
            group-hover:-rotate-12
          "/>
      )}
    </button>
  );
}

 
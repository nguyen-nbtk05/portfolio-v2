"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { AnimatedThemeToggler } from "./animated-theme-toggler";
import Magnetic from "./Magnetic";

export default function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <Magnetic>
      <AnimatedThemeToggler
        theme={mounted && resolvedTheme === "dark" ? "dark" : "light"}
        onThemeChange={setTheme}
        disabled={!mounted}
        aria-pressed={mounted && resolvedTheme === "dark"}
        className="navbar-control-surface flex h-full min-h-11 min-w-11 items-center justify-center rounded-md px-3 py-2 text-gray-600 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:text-gray-300 dark:hover:text-white [&_svg]:h-5 [&_svg]:w-5"
        aria-label={label}
      >
        <Moon aria-hidden="true" className="dark:hidden" />
        <Sun aria-hidden="true" className="hidden dark:block" />
      </AnimatedThemeToggler>
    </Magnetic>
  );
}

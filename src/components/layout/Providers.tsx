"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { unlocalizedPath } from "@/lib/i18n";
import SplashScreen from "./SplashScreen";

let previousScrollPath: string | undefined;
const noSubscription = () => () => {};
const inertThemeScript = { type: "text/plain" };

function RestoreDocumentTheme() {
  const { resolvedTheme } = useTheme();

  useLayoutEffect(() => {
    if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;

    // Remounting the locale layout can clear the attributes on <html> before next-themes reapplies them.
    const root = document.documentElement;
    if (root.classList.contains("light") || root.classList.contains("dark")) return;
    root.classList.add(resolvedTheme);
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  return null;
}

function ScrollManager() {
  const lenis = useLenis();
  const path = unlocalizedPath(usePathname());

  useEffect(() => {
    if (!lenis || previousScrollPath === path) return;
    previousScrollPath = path;
    if (!window.location.hash) lenis.scrollTo(0, { immediate: true });
  }, [path, lenis]);

  return null;
}

export default function Providers({ children, splashLabel }: { children: ReactNode; splashLabel: string }) {
  // The bootstrap runs in the server HTML. Locale changes remount the provider in the same document.
  const isInitialHtml = useSyncExternalStore(noSubscription, () => false, () => true);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={isInitialHtml ? undefined : inertThemeScript}
    >
      <RestoreDocumentTheme />
      <ReactLenis root>
        <SplashScreen label={splashLabel} isInitialHtml={isInitialHtml} />
        <ScrollManager />
        {children}
      </ReactLenis>
    </ThemeProvider>
  );
}

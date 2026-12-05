"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { locales, localizedPath, unlocalizedPath, type Locale } from "@/lib/i18n";

// The navigation can remount when the locale changes. Resume the slider at its current position.
let previousSelection: { path: string; position: MotionValue<number> } | undefined;
let pendingFocus: { path: string; locale: Locale } | undefined;

export default function LanguageToggle({ locale, label, languageNames }: {
  locale: Locale;
  label: string;
  languageNames: Record<Locale, string>;
}) {
  const path = unlocalizedPath(usePathname());
  const target = locale === "en" ? 0 : 1;
  const reducedMotion = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const start = !reducedMotion && previousSelection?.path === path ? previousSelection.position.get() : target;
  const position = useMotionValue(start);
  const x = useTransform(position, (value) => `${value * 100}%`);
  const englishOpacity = useTransform(position, [0, 1], [1, 0.63]);
  const vietnameseOpacity = useTransform(position, [0, 1], [0.63, 1]);

  useLayoutEffect(() => {
    if (reducedMotion || previousSelection?.path !== path) {
      position.set(target);
    } else if (previousSelection.position !== position) {
      position.set(previousSelection.position.get());
    }
    previousSelection = { path, position };

    if (pendingFocus && pendingFocus.path !== path) pendingFocus = undefined;
    if (pendingFocus?.path === path && pendingFocus.locale === locale) {
      pendingFocus = undefined;
      if (document.activeElement === document.body) {
        track.current?.querySelector<HTMLAnchorElement>('[aria-current="true"]')?.focus({ preventScroll: true });
      }
    }

    if (position.get() !== target) {
      const slide = animate(position, target, { duration: 0.2, ease: [0.22, 0.8, 0.35, 1] });
      return () => slide.stop();
    }
  }, [locale, path, position, reducedMotion, target]);

  return (
    <div
      ref={track}
      role="group"
      aria-label={label}
      className="relative isolate grid grid-cols-2 self-center rounded-lg border border-[#E4E4E4] bg-white p-1 dark:border-[#2A2A2A] dark:bg-black"
    >
      <motion.span
        aria-hidden="true"
        style={{ x }}
        className="pointer-events-none absolute left-1 top-1 size-[35px] rounded-md bg-neutral-100 dark:bg-[#1D1D1D]"
      />
      {locales.map((choice) => (
        <Link
          key={choice}
          href={localizedPath(choice, path)}
          hrefLang={choice}
          aria-current={choice === locale ? "true" : undefined}
          aria-label={`${choice.toUpperCase()} · ${languageNames[choice]}`}
          className="relative flex size-[35px] items-center justify-center rounded-md text-[13px] font-bold text-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:text-neutral-50 [&:not([aria-current]):hover]:bg-black/[0.035] dark:[&:not([aria-current]):hover]:bg-white/5"
          onNavigate={(event) => {
            if (choice === locale) {
              event.preventDefault();
            } else if (track.current?.contains(document.activeElement)) {
              pendingFocus = { path, locale: choice };
            }
          }}
          prefetch={choice !== locale}
          scroll={false}
        >
          <motion.span style={{ opacity: choice === "en" ? englishOpacity : vietnameseOpacity }}>
            {choice.toUpperCase()}
          </motion.span>
        </Link>
      ))}
    </div>
  );
}

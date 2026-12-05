"use client";

import { useEffect, useId, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { RiArrowDownSLine, RiListUnordered } from "@remixicon/react";
import type { BlogHeading } from "@/lib/mdx";
import type { Locale } from "@/lib/i18n";
import { messages } from "@/lib/messages";

export default function BlogTableOfContents({ headings, locale, contentLocale }: {
  headings: BlogHeading[];
  locale: Locale;
  contentLocale: Locale;
}) {
  const text = messages[locale].blog;
  const lenis = useLenis();
  const linksId = useId();
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState(headings[0]?.id);
  const topLevel = headings.reduce((level, heading) => Math.min(level, heading.level), 6);

  useEffect(() => {
    const targets = headings
      .map(({ id }) => document.getElementById(id))
      .filter((target) => target !== null)
      .reverse();

    function updateActiveHeading() {
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atBottom ? targets[0] : targets.find((target) => target.getBoundingClientRect().top <= 112);
      setActiveId(current?.id ?? headings[0]?.id);
    }

    updateActiveHeading();
    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);
    return () => {
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [headings]);

  function handleHeadingClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (!lenis || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const { hash } = event.currentTarget;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    target.focus({ preventScroll: true });
    lenis.scrollTo(target);
  }

  return (
    <aside className="min-w-0 lg:order-last lg:sticky lg:top-24">
      <nav aria-label={text.contents} className="rounded-md border border-gray-200 bg-white dark:border-[#1F1F1F] dark:bg-[#0A0A0A]">
        <div className="relative flex min-h-11 items-center gap-2 px-4 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
          <RiListUnordered size={16} aria-hidden="true" />
          <h2>{text.contents}</h2>
          <button
            type="button"
            aria-label={text.toggleContents}
            aria-controls={linksId}
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
            className="absolute inset-0 flex items-center justify-end rounded-md px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500/50 lg:hidden"
          >
            <RiArrowDownSLine
              size={18}
              aria-hidden="true"
              className={`transition-transform duration-200 motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        <div
          id={linksId}
          className={`grid transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none lg:visible lg:grid-rows-[1fr] ${expanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
        >
          <div className="min-h-0 overflow-hidden">
            <ul lang={contentLocale} data-lenis-prevent className="max-h-[45vh] space-y-1 overflow-y-auto overscroll-contain px-2 pb-2 lg:max-h-[calc(100dvh-10rem)]">
              {headings.map(({ id, level, title }) => (
                <li key={id} style={{ marginInlineStart: Math.min(level - topLevel, 3) * 12 }}>
                  <a
                    href={`#${encodeURIComponent(id)}`}
                    aria-current={id === activeId ? "location" : undefined}
                    onClick={(event) => handleHeadingClick(event, id)}
                    className={`block min-h-11 break-words rounded-md px-2.5 py-3 text-sm leading-snug transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500/50 motion-reduce:transition-none lg:min-h-0 lg:py-2 ${id === activeId ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-100"}`}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </aside>
  );
}

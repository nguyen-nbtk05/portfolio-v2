"use client";

import { useRef, useState, type ReactNode } from "react";
import { RiCheckLine, RiFileCopyLine } from "@remixicon/react";
import type { Locale } from "@/lib/i18n";
import { messages } from "@/lib/messages";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="absolute right-3 top-3 z-10 rounded-md border border-gray-800 bg-[#161616]/80 p-1.5 text-gray-400 opacity-0 transition-opacity duration-200 hover:bg-[#202020]/90 hover:text-white focus:opacity-100 group-hover:opacity-100 dark:border-white/5"
      title="Copy to clipboard"
      aria-label="Copy code to clipboard"
    >
      {copied ? <RiCheckLine size={16} className="text-emerald-400" /> : <RiFileCopyLine size={16} />}
    </button>
  );
}

export function CodeBlock({ children, locale }: { children?: ReactNode; locale: Locale }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const text = messages[locale].blog;
  const label = copied ? text.copied : text.copy;

  const handleCopy = async () => {
    const text = ref.current?.textContent ?? "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="not-prose group relative my-6 overflow-hidden rounded-md border border-gray-200 bg-white text-gray-800 dark:border-[#1F1F1F] dark:bg-[#121212] dark:text-gray-200">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute right-3 top-3 z-10 rounded-md border border-gray-200 bg-gray-50 p-1.5 text-gray-600 opacity-0 transition-opacity duration-200 hover:bg-gray-100 hover:text-gray-900 focus:opacity-100 group-hover:opacity-100 dark:border-white/10 dark:bg-[#161616] dark:text-gray-400 dark:hover:bg-[#202020] dark:hover:text-white"
        lang={locale}
        title={label}
        aria-label={label}
      >
        {copied ? <RiCheckLine size={16} className="text-emerald-600 dark:text-emerald-400" /> : <RiFileCopyLine size={16} />}
      </button>
      <pre ref={ref} className="mr-12 overflow-x-auto py-4 pl-5 pr-2 text-sm leading-relaxed">
        {children}
      </pre>
    </div>
  );
}

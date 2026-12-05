"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n";
import { messages } from "@/lib/messages";

function Loading({ locale }: { locale: Locale }) {
  return <div className="px-4 py-4 text-sm text-gray-400 sm:px-8">{messages[locale].github.loading}</div>;
}

const EnglishGraph = dynamic(() => import("./GithubGraph"), {
  ssr: false,
  loading: () => <Loading locale="en" />,
});

const VietnameseGraph = dynamic(() => import("./GithubGraph"), {
  ssr: false,
  loading: () => <Loading locale="vi" />,
});

export default function GithubGraphLazy({ locale }: { locale: Locale }) {
  const Graph = locale === "vi" ? VietnameseGraph : EnglishGraph;
  return <Graph locale={locale} />;
}

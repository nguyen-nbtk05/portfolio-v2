"use client";

import { useParams } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { BlogsHeading, BlogSkeletonGrid } from "@/components/ui/BlogSkeleton";

export default function Loading() {
  const { locale } = useParams<{ locale: Locale }>();

  return (
    <div className="flex w-full flex-col gap-4 px-8 pb-24 pt-16">
      <BlogsHeading locale={locale} />
      <BlogSkeletonGrid count={4} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  RiArrowLeftLine,
  RiAwardLine,
  RiCalendarLine,
  RiCodeSSlashLine,
  RiExternalLinkLine,
  RiGithubLine,
  RiPriceTag3Line,
  RiTimeLine,
  RiUserStarLine,
} from "@remixicon/react";
import BlogTableOfContents from "@/components/ui/BlogTableOfContents";
import { getBlog, getBlogSlugs } from "@/lib/content";
import { blogPath, localizedPath, localizedPaths, otherLocale, type Locale } from "@/lib/i18n";
import { compileBlogMdx } from "@/lib/mdx";
import { messages } from "@/lib/messages";
import { openGraphLocales, TWITTER_CREATOR } from "@/lib/site";

export function getBlogStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function getBlogMetadata(locale: Locale, params: Promise<{ slug: string }>): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlog(slug, locale);
  if (!blog) return { title: messages[locale].blog.missing };

  const path = blogPath(slug);
  const canonical = localizedPath(blog.locale, path);
  const alternate = otherLocale(locale);
  const hasTranslation = blog.locale === locale && getBlog(slug, alternate)?.locale === alternate;

  return {
    title: blog.title,
    description: blog.excerpt,
    alternates: { canonical, languages: hasTranslation ? localizedPaths(path) : undefined },
    openGraph: {
      type: "article",
      url: canonical,
      locale: openGraphLocales[blog.locale],
      title: blog.title,
      description: blog.excerpt,
      ...(blog.thumbnail ? { images: [{ url: blog.thumbnail }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      creator: TWITTER_CREATOR,
      ...(blog.thumbnail ? { images: [blog.thumbnail] } : {}),
    },
  };
}

function formatDate(dateValue: string, locale: Locale) {
  const date = new Date(dateValue);
  return isNaN(date.getTime()) ? dateValue : date.toLocaleDateString(locale === "vi" ? "vi-VN" : "en-US", { timeZone: "UTC" });
}

export default async function BlogDetailPage({ locale, params }: { locale: Locale; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = getBlog(slug, locale);
  if (!blog) notFound();

  const text = messages[locale].blog;
  const { content, headings } = await compileBlogMdx(blog.body, locale, blog.locale);
  const isProjectShowcase = blog.category === messages.en.blog.showcase || blog.category === messages.vi.blog.showcase;

  return (
    <div className="flex w-full flex-col gap-4 px-4 py-16 text-black transition-colors duration-300 dark:text-white md:px-8">
      <Link href={localizedPath(locale, "/blogs")} className="inline-flex w-fit items-center gap-2 text-gray-500 transition-colors hover:text-black dark:hover:text-white">
        <RiArrowLeftLine size={20} />
        <span>{text.back}</span>
      </Link>

      {blog.locale !== locale && (
        <p className="text-sm text-gray-600 dark:text-gray-400">{text.fallback}</p>
      )}

      <div className="overflow-hidden rounded-md border border-gray-200 bg-white p-6 shadow-sm dark:border-[#1F1F1F] dark:bg-[#0A0A0A] md:p-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600 dark:border-blue-900/30 dark:bg-blue-950/30 dark:text-blue-400">
              {isProjectShowcase ? <RiAwardLine size={14} /> : <RiPriceTag3Line size={14} />}
              {isProjectShowcase ? text.showcase : <span lang={blog.locale}>{blog.category}</span>}
            </span>
            <span className="flex items-center gap-1 text-sm text-gray-500">
              <RiCalendarLine size={16} />
              <time dateTime={blog.date}>{formatDate(blog.date, locale)}</time>
            </span>
          </div>

          <h1 lang={blog.locale} className="text-3xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-4xl">{blog.title}</h1>
          <p lang={blog.locale} className="max-w-4xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">{blog.excerpt}</p>

          {isProjectShowcase && (
            <div className="mt-2 grid grid-cols-1 gap-4 border-t border-gray-100 pt-6 dark:border-white/5 md:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  <RiUserStarLine size={14} /> {text.role}
                </span>
                <span lang={blog.role ? blog.locale : locale} className="text-sm font-semibold text-gray-800 dark:text-gray-200">{blog.role || text.defaultRole}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  <RiTimeLine size={14} /> {text.timeline}
                </span>
                <span lang={blog.timeline ? blog.locale : locale} className="text-sm font-semibold text-gray-800 dark:text-gray-200">{blog.timeline || text.defaultTimeline}</span>
              </div>
            </div>
          )}

          {(blog.githubUrl || blog.liveDemoUrl) && (
            <div className="mt-4 flex flex-wrap gap-3">
              {blog.githubUrl && (
                <a href={blog.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-[#2A2A2A] dark:text-gray-200 dark:hover:bg-[#141414]">
                  <RiGithubLine size={18} />
                  {text.github}
                </a>
              )}
              {blog.liveDemoUrl && (
                <a href={blog.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-black">
                  <RiExternalLinkLine size={18} />
                  {messages[locale].openDemo}
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {blog.techStack.length > 0 && (
        <div className="flex flex-col gap-4 rounded-md border border-gray-200 bg-white p-6 dark:border-[#1F1F1F] dark:bg-[#0A0A0A]">
          <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-400">
            <RiCodeSSlashLine size={16} /> {text.tech}
          </h2>
          <div className="flex flex-wrap gap-2">
            {blog.techStack.map((tech) => (
              <span key={tech} className="rounded-md border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-800 dark:border-white/5 dark:bg-[#121212] dark:text-gray-300">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={headings.length > 0 ? "grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_16rem]" : undefined}>
        {headings.length > 0 && <BlogTableOfContents headings={headings} locale={locale} contentLocale={blog.locale} />}
        <article lang={blog.locale} className="prose min-w-0 max-w-none text-[1.0625rem] leading-relaxed text-gray-700 prose-headings:scroll-mt-24 prose-img:mx-auto prose-img:max-w-[min(90%,40rem)] dark:prose-invert dark:text-gray-300">
          {content}
        </article>
      </div>
    </div>
  );
}

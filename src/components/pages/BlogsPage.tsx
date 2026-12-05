import type { Metadata } from "next";
import { getBlogs } from "@/lib/content";
import { blogPath, localizedPath, localizedPaths, type Locale } from "@/lib/i18n";
import { messages } from "@/lib/messages";
import { OG_IMAGE, openGraphLocales, TWITTER_CREATOR } from "@/lib/site";
import { BlogsHeading } from "@/components/ui/BlogSkeleton";
import Cards from "@/components/ui/Cards";

export function getBlogsMetadata(locale: Locale): Metadata {
  const { nav, blog } = messages[locale];
  const path = localizedPath(locale, "/blogs");

  return {
    title: nav.blogs,
    description: blog.description,
    alternates: { canonical: path, languages: localizedPaths("/blogs") },
    openGraph: {
      type: "website",
      url: path,
      locale: openGraphLocales[locale],
      title: nav.blogs,
      description: blog.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: nav.blogs,
      description: blog.description,
      images: [OG_IMAGE],
      creator: TWITTER_CREATOR,
    },
  };
}

export default function BlogsPage({ locale }: { locale: Locale }) {
  const blogs = getBlogs(locale);
  const text = messages[locale].blog;

  return (
    <div id="blogs" className="flex w-full flex-col gap-4 px-8 pb-24 pt-16 text-black transition-colors duration-300 dark:text-white">
      <BlogsHeading locale={locale} />

      {blogs.length === 0 && (
        <div className="flex w-full animate-fade-in-up flex-col items-center justify-center rounded-md border-2 border-solid border-gray-200 bg-gray-50/50 py-10 text-center dark:border-[#1F1F1F] dark:bg-[#161b22]/50">
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">{text.emptyHeading}</h2>
          <p className="mx-auto max-w-md px-4 leading-relaxed text-gray-500 dark:text-gray-400">
            {text.emptyDescription} <br />
            {text.emptyFollowUp}
          </p>
        </div>
      )}

      {blogs.length > 0 && (
        <div className="grid w-full max-w-6xl grid-cols-1 gap-4 md:grid-cols-2">
          {blogs.map((blog) => (
            <Cards
              key={blog.slug}
              title={blog.title}
              description={blog.excerpt}
              techStack={blog.category ? [blog.category] : []}
              image={blog.thumbnail}
              imageAlt=""
              lang={blog.locale}
              to={localizedPath(locale, blogPath(blog.slug))}
            />
          ))}
        </div>
      )}
    </div>
  );
}

import type { MetadataRoute } from "next";
import { getBlogs } from "@/lib/content";
import { blogPath, locales, localizedPath, localizedPaths, otherLocale, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

function sitemapEntry(locale: Locale, path: string, hasTranslation: boolean): MetadataRoute.Sitemap[number] {
  const { en, vi } = localizedPaths(path);
  return {
    url: `${SITE_URL}${localizedPath(locale, path)}`,
    lastModified: new Date(),
    ...(hasTranslation && { alternates: { languages: { en: `${SITE_URL}${en}`, vi: `${SITE_URL}${vi}` } } }),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = {
    en: getBlogs("en").filter(({ locale }) => locale === "en"),
    vi: getBlogs("vi").filter(({ locale }) => locale === "vi"),
  };

  return locales.flatMap((locale) => {
    const translatedSlugs = new Set(posts[otherLocale(locale)].map(({ slug }) => slug));
    return [
      ...["/", "/blogs"].map((path) => sitemapEntry(locale, path, true)),
      ...posts[locale].map(({ slug }) => sitemapEntry(locale, blogPath(slug), translatedSlugs.has(slug))),
    ];
  });
}

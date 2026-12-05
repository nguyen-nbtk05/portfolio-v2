export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];
export const localeRequestHeader = "x-portfolio-locale";

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "vi" : "en";
}

export function localizedPath(locale: Locale, path: string): string {
  return locale === "vi" ? `/vi${path === "/" ? "" : path}` : path;
}

export function unlocalizedPath(path: string): string {
  return path.replace(/^\/(?:en|vi)(?=\/|$)/, "") || "/";
}

export function blogPath(slug: string): string {
  return `/blogs/${encodeURIComponent(slug)}`;
}

export function localizedPaths(path: string) {
  return { en: localizedPath("en", path), vi: localizedPath("vi", path) };
}

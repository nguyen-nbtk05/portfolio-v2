import type { Metadata } from "next";
import { localizedPath, localizedPaths, type Locale } from "./i18n";
import { messages } from "./messages";

export const SITE_URL = "https://nguyen.nbtk05.id.vn";
export const SITE_NAME = "Nora";
export const OG_IMAGE = "/cover.jpg";
export const TWITTER_CREATOR = "@nguyen-nbtk05";

export const GTAG_ID = "G-BJB6KL5L9J";
export const UMAMI_SRC = "https://cloud.umami.is/script.js";
export const UMAMI_WEBSITE_ID = "b904ab17-f595-45f7-a637-1f62564536f0";

export const openGraphLocales: Record<Locale, string> = { en: "en_US", vi: "vi_VN" };

export function getSiteMetadata(locale: Locale): Metadata {
  const { title, description } = messages[locale].site;
  const path = localizedPath(locale, "/");

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${SITE_NAME}` },
    description,
    keywords: [
      SITE_NAME,
      messages[locale].profile.networks,
      messages[locale].profile.communications,
      "Linux",
      "Python",
      locale === "vi" ? "Hồ sơ cá nhân" : "Portfolio",
    ],
    authors: [{ name: SITE_NAME }],
    robots: { index: true, follow: true },
    alternates: { canonical: path, languages: localizedPaths("/") },
    openGraph: {
      type: "website",
      url: path,
      locale: openGraphLocales[locale],
      title,
      description,
      images: [{ url: OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
      creator: TWITTER_CREATOR,
    },
    icons: { icon: OG_IMAGE },
  };
}

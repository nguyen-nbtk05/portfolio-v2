import type { Viewport } from "next";
import { Caveat, Hanken_Grotesk } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import Providers from "@/components/layout/Providers";
import PageLayout from "@/components/layout/PageLayout";
import Profile from "@/components/sections/Profile";
import Navbar from "@/components/layout/Navbar";
import { getProfile } from "@/lib/content";
import { localizedPath, type Locale } from "@/lib/i18n";
import { messages } from "@/lib/messages";
import {
  GTAG_ID,
  SITE_URL,
  UMAMI_SRC,
  UMAMI_WEBSITE_ID,
} from "@/lib/site";
import "@/app/globals.css";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-hanken-grotesk",
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

export default function SiteLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  const profile = getProfile(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: new URL(localizedPath(locale, "/"), SITE_URL).href,
    email: `mailto:${profile.email}`,
    image: profile.avatar,
    sameAs: Object.values(profile.social),
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${hankenGrotesk.variable} ${caveat.variable}`}>
        <Providers splashLabel={messages[locale].loading}>
          <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors duration-300 dark:bg-[#0A0A0A] dark:text-gray-100">
            <div className="flex-1 sm:px-6 lg:px-16">
              <div className="flex min-h-screen flex-col border-x border-solid border-gray-200 bg-white transition-colors duration-300 dark:border-[#1F1F1F] dark:bg-[#0A0A0A] lg:flex-row">
                <PageLayout profile={<Profile locale={locale} />}>
                  <Navbar locale={locale} />
                  {children}
                </PageLayout>
              </div>
            </div>
          </div>
        </Providers>

        <Analytics />

        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GTAG_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GTAG_ID}');`}
        </Script>
        <Script src={UMAMI_SRC} data-website-id={UMAMI_WEBSITE_ID} strategy="afterInteractive" />
        <Script id="jsonld-person" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(jsonLd)}
        </Script>
      </body>
    </html>
  );
}

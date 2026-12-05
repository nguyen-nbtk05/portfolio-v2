import SiteLayout from "@/components/layout/SiteLayout";
import { locales } from "@/lib/i18n";
import { routeLocale } from "@/lib/route-locale";
import { getSiteMetadata } from "@/lib/site";

export { viewport } from "@/components/layout/SiteLayout";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return getSiteMetadata(routeLocale((await params).locale));
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  return <SiteLayout locale={routeLocale((await params).locale)}>{children}</SiteLayout>;
}

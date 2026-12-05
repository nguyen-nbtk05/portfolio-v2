import BlogDetailPage, { getBlogMetadata, getBlogStaticParams } from "@/components/pages/BlogDetailPage";
import { routeLocale } from "@/lib/route-locale";

export const dynamicParams = false;
export const generateStaticParams = getBlogStaticParams;

type BlogPageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: BlogPageProps) {
  return getBlogMetadata(routeLocale((await params).locale), params);
}

export default async function Page({ params }: BlogPageProps) {
  return <BlogDetailPage locale={routeLocale((await params).locale)} params={params} />;
}

import BlogsPage, { getBlogsMetadata } from "@/components/pages/BlogsPage";
import { routeLocale } from "@/lib/route-locale";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return getBlogsMetadata(routeLocale((await params).locale));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <BlogsPage locale={routeLocale((await params).locale)} />;
}

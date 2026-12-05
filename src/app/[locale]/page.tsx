import HomePage from "@/components/pages/HomePage";
import { routeLocale } from "@/lib/route-locale";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <HomePage locale={routeLocale((await params).locale)} />;
}

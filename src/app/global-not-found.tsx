import { headers } from "next/headers";
import SiteLayout from "@/components/layout/SiteLayout";
import NotFound from "@/components/pages/NotFound";
import { localeRequestHeader } from "@/lib/i18n";
import { messages } from "@/lib/messages";

export default async function GlobalNotFound() {
  const locale = (await headers()).get(localeRequestHeader) === "vi" ? "vi" : "en";

  return (
    <SiteLayout locale={locale}>
      <title>{messages[locale].notFound.title}</title>
      <meta name="robots" content="noindex" />
      <NotFound locale={locale} />
    </SiteLayout>
  );
}

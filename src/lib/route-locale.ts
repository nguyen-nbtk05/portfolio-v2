import { notFound } from "next/navigation";
import { locales, type Locale } from "./i18n";

export function routeLocale(value: string): Locale {
  const locale = locales.find((supported) => supported === value);
  if (!locale) notFound();
  return locale;
}

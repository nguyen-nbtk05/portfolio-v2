import Link from "next/link";
import { localizedPath, type Locale } from "@/lib/i18n";
import { messages } from "@/lib/messages";
import LanguageToggle from "../ui/LanguageToggle";
import Magnetic from "../ui/Magnetic";
import ThemeToggle from "../ui/ThemeToggle";

const linkClass = "flex min-h-11 items-center whitespace-nowrap rounded-md border border-gray-200 bg-white/90 px-2.5 py-2 text-sm font-semibold text-gray-600 backdrop-blur-sm transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:border-[#1F1F1F] dark:bg-black/90 dark:text-gray-300 dark:hover:text-white min-[360px]:px-3 sm:bg-white/50 sm:px-4 sm:text-lg sm:dark:bg-black/50";

export default function Navbar({ locale }: { locale: Locale }) {
  const text = messages[locale].nav;

  return (
    <nav aria-label={text.label} className="fixed right-3 top-5 z-40 flex gap-1.5 transition-all duration-300 min-[360px]:right-5 min-[360px]:gap-2 sm:right-6 sm:gap-4 md:right-20">
      <Magnetic>
        <Link href={localizedPath(locale, "/")} className={linkClass}>
          {text.home}
        </Link>
      </Magnetic>

      <Magnetic>
        <Link href={localizedPath(locale, "/blogs")} className={linkClass}>
          {text.blogs}
        </Link>
      </Magnetic>

      <Magnetic scale={0.2} className="self-center motion-reduce:!transform-none">
        <LanguageToggle label={text.language} languageNames={text.languageNames} locale={locale} />
      </Magnetic>
      <ThemeToggle label={text.toggleTheme} />
    </nav>
  );
}

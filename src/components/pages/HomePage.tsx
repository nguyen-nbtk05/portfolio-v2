import { getProjects } from "@/lib/content";
import Profile from "@/components/sections/Profile";
import Header from "@/components/sections/Header";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import GithubGraphLazy from "@/components/sections/GithubGraphLazy";
import type { Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);

  return (
    <>
      <div className="block pt-20 lg:hidden lg:pt-0">
        <Profile locale={locale} />
      </div>
      <Header locale={locale} />
      <Skills locale={locale} projects={projects} />
      <Projects locale={locale} projects={projects} />
      <GithubGraphLazy locale={locale} />
      <Education locale={locale} />
      <Contact locale={locale} />
    </>
  );
}

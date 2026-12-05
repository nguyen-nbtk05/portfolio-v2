import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { otherLocale, type Locale } from "./i18n";
import {
  BlogSchema,
  EducationItemSchema,
  FeaturedItemSchema,
  ProfileSchema,
  ProjectSchema,
  type Blog,
  type EducationItem,
  type FeaturedItem,
  type Profile,
  type Project,
} from "./types";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

type EntrySchema<T> = { safeParse: (data: unknown) => { success: boolean; data?: T } };
type BlogEntry = Blog & { body: string; locale: Locale };

function collectionPath(collection: string, locale: Locale) {
  return locale === "vi" ? path.join(CONTENT_DIR, collection, "vi") : path.join(CONTENT_DIR, collection);
}

function readMdxDir<T>(collection: string, locale: Locale, schema: EntrySchema<T>) {
  const full = collectionPath(collection, locale);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((file) => parseMdx(fs.readFileSync(path.join(full, file), "utf-8"), schema, file.replace(/\.mdx?$/, "")))
    .filter((entry) => entry !== null);
}

function readMdxFile<T>(collection: string, slug: string, locale: Locale, schema: EntrySchema<T>) {
  if (slug.includes("/") || slug.includes("\\")) return null;

  const dir = collectionPath(collection, locale);
  const file = [path.join(dir, `${slug}.mdx`), path.join(dir, `${slug}.md`)].find((candidate) => fs.existsSync(candidate));
  return file ? parseMdx(fs.readFileSync(file, "utf-8"), schema, slug) : null;
}

function parseMdx<T>(
  raw: string,
  schema: EntrySchema<T>,
  slug: string,
): (T & { slug: string; body: string }) | null {
  const { data, content: body } = matter(raw);
  const parsed = schema.safeParse(data);
  if (!parsed.success || !parsed.data) {
    console.warn(`[content] invalid frontmatter: ${slug}`);
    return null;
  }
  return { ...parsed.data, slug, body };
}

export function getProjects(locale: Locale = "en"): Project[] {
  const english = readMdxDir("projects", "en", ProjectSchema);
  const entries = locale === "en" ? english : [...english, ...readMdxDir("projects", locale, ProjectSchema)];
  return Array.from(new Map(entries.map((entry) => [entry.slug, entry])).values())
    .map(({ body: _body, ...rest }) => rest)
    .sort((a, b) => (b.order ?? 0) - (a.order ?? 0));
}

export function getProject(slug: string, locale: Locale = "en"): (Project & { body: string }) | null {
  const entry = readMdxFile("projects", slug, locale, ProjectSchema);
  return entry ?? (locale === "vi" ? readMdxFile("projects", slug, "en", ProjectSchema) : null);
}

function readBlogs(locale: Locale): BlogEntry[] {
  return readMdxDir("blogs", locale, BlogSchema).map((entry) => ({ ...entry, locale }));
}

export function getBlogs(locale: Locale = "en"): (Blog & { locale: Locale })[] {
  const entries = [...readBlogs(otherLocale(locale)), ...readBlogs(locale)];
  return Array.from(new Map(entries.map((entry) => [entry.slug, entry])).values())
    .map(({ body: _body, ...rest }) => rest)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getBlog(slug: string, locale: Locale = "en"): BlogEntry | null {
  const entry = readMdxFile("blogs", slug, locale, BlogSchema);
  if (entry) return { ...entry, locale };

  const fallbackLocale = otherLocale(locale);
  const fallback = readMdxFile("blogs", slug, fallbackLocale, BlogSchema);
  return fallback && { ...fallback, locale: fallbackLocale };
}

export function getBlogSlugs(): string[] {
  return getBlogs().map(({ slug }) => slug);
}

export function getEducation(locale: Locale = "en"): EducationItem[] {
  const file = locale === "vi" ? "education.vi.json" : "education.json";
  const arr = JSON.parse(
    fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8"),
  ) as unknown[];
  return arr.map((x) => EducationItemSchema.parse(x));
}

function readJson<T>(file: string, schema: { parse: (d: unknown) => T }): T {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
  return schema.parse(JSON.parse(raw));
}

export function getProfile(locale: Locale = "en"): Profile {
  const profile = readJson("profile.json", ProfileSchema);
  return locale === "vi" && profile.roleVi ? { ...profile, role: profile.roleVi } : profile;
}

export function getFeatured(): FeaturedItem[] {
  const arr = JSON.parse(
    fs.readFileSync(path.join(CONTENT_DIR, "featured.json"), "utf-8"),
  ) as unknown[];
  return arr.map((x) => FeaturedItemSchema.parse(x));
}

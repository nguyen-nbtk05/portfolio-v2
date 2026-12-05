import type { Root } from "hast";
import { createElement } from "react";
import { toString } from "hast-util-to-string";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import { visit } from "unist-util-visit";
import { CodeBlock } from "@/components/ui/CodeBlock";
import type { Locale } from "./i18n";
import { messages } from "./messages";

export type BlogHeading = {
  id: string;
  level: number;
  title: string;
};

const prettyCodeOptions: PrettyCodeOptions = {
  theme: { dark: "github-dark", light: "github-light" },
  keepBackground: false,
};

export async function compileBlogMdx(source: string, locale: Locale, contentLocale: Locale) {
  const headings: BlogHeading[] = [];
  const text = messages[contentLocale].blog;

  function collectHeadings() {
    return (tree: Root) => {
      visit(tree, "element", (node) => {
        const { id, className, hidden } = node.properties;
        if (!/^h[1-6]$/.test(node.tagName) || typeof id !== "string" || !id || hidden) return;
        if (Array.isArray(className) && className.includes("sr-only")) return;

        const title = toString(node).trim();
        if (!title) return;

        node.properties.tabIndex ??= -1;
        headings.push({ id, level: Number(node.tagName[1]), title });
      });
    };
  }

  const { content } = await compileMDX({
    source,
    components: { pre: (props) => createElement(CodeBlock, { ...props, locale }) },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        remarkRehypeOptions: {
          footnoteLabel: text.footnotes,
          footnoteBackLabel: text.footnoteBack,
        },
        rehypePlugins: [rehypeSlug, collectHeadings, [rehypePrettyCode, prettyCodeOptions]],
      },
    },
  });

  return { content, headings };
}

import { articlePath, articles, type Article } from "./articles";
import { founder, organization } from "@/lib/entities";

function categoryFor(article: Article) {
  if (article.category) return article.category;
  const slug = article.slug;
  if (/seo|aeo|ai-overviews|chatgpt/.test(slug)) return "SEO & AI search";
  if (/facebook|meta-ads|google-ads/.test(slug)) return "Paid advertising";
  if (/leads?|whatsapp/.test(slug)) return "Lead generation";
  return "Marketing strategy";
}

export const blogEntries = articles
  .filter((article) => !article.path)
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
  .map((article) => ({
    href: articlePath(article),
    title: article.title,
    description: article.description,
    category: categoryFor(article),
    author: article.author === "founder" ? founder.name : organization.name,
    updated: article.dateModified,
  }));

export type BlogEntry = (typeof blogEntries)[number];

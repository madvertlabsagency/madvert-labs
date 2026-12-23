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

/** Broad topic used to group guides, so one-off categories still sit next to related ones. */
function topicOf(category: string) {
  if (/seo/i.test(category)) return "search";
  if (/advertising|performance|measurement/i.test(category)) return "paid";
  if (/creative|branding/i.test(category)) return "creative";
  if (/conversion|ecommerce/i.test(category)) return "ecommerce";
  return category;
}

const guideRing = [...blogEntries].sort((a, b) => topicOf(a.category).localeCompare(topicOf(b.category)) || a.href.localeCompare(b.href));

/**
 * The next guides after `href` in a ring ordered by topic. Every guide links to `limit` others and
 * is linked from about as many, so no article depends on the /insights index alone.
 */
export function moreGuides(href: string, exclude: string[] = [], limit = 4): BlogEntry[] {
  const start = guideRing.findIndex((e) => e.href === href);
  if (start < 0) return [];
  return [...guideRing.slice(start + 1), ...guideRing.slice(0, start)].filter((e) => !exclude.includes(e.href)).slice(0, limit);
}

/** Guides that link to `path` as a related page, newest first: the reading list for a service or industry page. */
export function guidesFor(path: string, exclude: string[] = [], limit = 8): BlogEntry[] {
  const linking = new Set(articles.filter((a) => a.related.some((r) => r.href === path)).map(articlePath));
  return blogEntries.filter((e) => linking.has(e.href) && !exclude.includes(e.href)).slice(0, limit);
}

export type BlogEntry = (typeof blogEntries)[number];

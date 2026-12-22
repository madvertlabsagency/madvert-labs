import type { Metadata } from "next";
import { ArticleTemplate } from "@/components/article/ArticleTemplate";
import { SiteAudit } from "@/components/tools/SiteAudit";
import type { Article } from "@/content/articles";
import { pageMetadata } from "@/lib/seo";
import { SITE_AUDIT_PATH } from "@/tools/site-audit/types";

const path = SITE_AUDIT_PATH;

/* Copy rule: describe only what src/tools/site-audit/audit.ts really checks, including its limits. */
const page: Article = {
  slug: "free-seo-audit",
  path,
  title: "Free SEO Audit Tool",
  metaTitle: "Free SEO Audit Tool: Google and AI Search Check",
  description:
    "Free SEO audit tool: enter your website to see what stops Google and AI search from finding it, where visitors leave without enquiring, and what to fix first.",
  eyebrow: "Free Tool",
  answer: [
    "This free SEO audit reads one page of your website the way a search crawler receives it and scores three things: whether Google can find and list the page, whether AI search such as ChatGPT can read it, and whether visitors have a clear way to become leads.",
    "You see the score and the three biggest leaks without signing up. Leave a name and email to open the full report with the fix for every problem, and download it as a PDF.",
  ],
  author: "founder",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  crumbs: [
    { name: "Insights", path: "/insights" },
    { name: "Free SEO Audit Tool", path },
  ],
  sections: [
    {
      id: "checks",
      label: "What is checked",
      title: "What the SEO audit checks",
      blocks: [
        {
          type: "table",
          caption: "Checks in each part of the audit",
          rowHeader: "Part",
          columns: ["What is checked", "Why it matters"],
          rows: [
            {
              label: "Found on Google",
              cells: ["HTTPS, indexing rules, robots.txt, title, description, main heading, mobile setup, canonical address, sitemap, image alt text and server response time", "A page Google cannot open, list or understand cannot bring search traffic"],
            },
            {
              label: "Readable by AI search",
              cells: ["Access for ChatGPT Search, Perplexity and Bing crawlers, text without JavaScript, business structured data, question headings and link previews", "AI answers can only use pages they are able to read"],
            },
            {
              label: "Turning visitors into leads",
              cells: ["WhatsApp and phone links, forms and booking tools, analytics and ad pixels", "Traffic is wasted when visitors cannot reach you or nobody can see where leads come from"],
            },
          ],
        },
      ],
    },
    {
      id: "score",
      label: "Reading the score",
      title: "How to read your SEO audit score",
      blocks: [
        {
          type: "p",
          text: "Each part is scored out of 100, and the total is the average of the three. A passed check earns full marks, an “Improve” result earns half and a “Fix first” result earns none. Checks that can hide a page completely, such as indexing rules, count for more than small ones, such as image alt text.",
        },
        {
          type: "p",
          text: "The score measures the page, not its Google position. A page can score 95 and still rank low because competitors have stronger content or more trusted links. Use the score to clear the basics, then work on [content and authority](/services/seo).",
        },
      ],
    },
    {
      id: "order",
      label: "What to fix first",
      title: "Which SEO problems to fix first",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Anything that blocks the page.** Fix noindex rules, robots.txt blocks and missing HTTPS before you touch the copy.",
            "**What the page says.** Write a clear title, one main heading and enough plain text to explain the service, the place and the buyer.",
            "**What happens after the click.** Add a WhatsApp or call button and a short form, and record both in analytics.",
            "**What AI search can quote.** Add business structured data and answer the [questions buyers ask](/insights/how-to-optimize-website-for-chatgpt) in full sentences.",
          ],
        },
      ],
    },
    {
      id: "limits",
      label: "Limits",
      title: "What this audit cannot see",
      blocks: [
        {
          type: "list",
          items: [
            "**It reads one page, not the whole site.** Run it again for each important service page.",
            "**It does not run JavaScript.** Buttons, forms or tracking added by scripts may be reported as missing. Many crawlers have the same limit.",
            "**It does not measure rankings, backlinks or Core Web Vitals.** Use Google Search Console and PageSpeed Insights for those.",
            "**It does not ask ChatGPT about your brand.** It checks whether AI search can read the page, not whether it recommends you.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is the SEO audit really free?",
      a: "Yes. The score and the three biggest problems appear without signing up. The full report asks for a first name and email, and there is nothing to pay.",
    },
    {
      q: "Can I audit any website?",
      a: "You can check any public page, including a competitor's. Some websites block automated visits, and the tool will tell you when that happens.",
    },
    {
      q: "How often should I run an SEO audit?",
      a: "Run it after a redesign, a change of hosting or a new plugin, because these often break titles, indexing rules or tracking without anyone noticing. A monthly check of your main pages is enough otherwise.",
    },
    {
      q: "Will fixing these problems put my site on page one?",
      a: "Not by itself. These fixes remove what holds a page back. Ranking also depends on how useful the content is, how strong competitors are and how many trusted sites link to you.",
    },
    {
      q: "What do you do with my details?",
      a: "Your name, email, website and audit results go to the Madvert Labs team so we can follow up about your report. You can unsubscribe at any time. See the [privacy policy](/privacy).",
    },
  ],
  related: [
    { href: "/services/seo", anchor: "SEO services", note: "Technical fixes, service pages and local search handled for you." },
    { href: "/services/ai-seo-aeo", anchor: "AI SEO and AEO services", note: "Make the business easier for AI search to read, trust and cite." },
    { href: "/insights/how-to-optimize-website-for-chatgpt", anchor: "How to optimize your website for ChatGPT", note: "The full guide behind the AI search checks." },
    { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Turn the traffic you already have into enquiries." },
    { href: "/services/digital-marketing", anchor: "Full Stack Digital Marketing", note: "One team for search, ads, website and follow-up." },
    { href: "/tools/cost-per-qualified-lead-calculator", anchor: "Cost per qualified lead calculator", note: "Work out what each serious enquiry costs you." },
  ],
  cta: {
    title: "Want Someone to",
    accent: "Fix the Leaks?",
    body: "Bring your audit to a Business Strategy Call. Madvert Labs will go through the results with you and say what to fix first.",
    label: "Book a Free Strategy Call",
  },
};

export const metadata: Metadata = pageMetadata({ title: page.metaTitle, description: page.description, path });

export default function FreeSeoAuditPage() {
  return <ArticleTemplate article={page} afterAnswer={<SiteAudit />} bookingContext="free_seo_audit" />;
}

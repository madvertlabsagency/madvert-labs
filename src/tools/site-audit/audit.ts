import { attr, parsePage } from "./html";
import { robotsAllows, sitemapFromRobots } from "./robots";
import { safeFetch, SafeFetchError, type FetchedPage, type FetchFailure } from "./safe-fetch";
import { groupLabels, type AuditCheck, type AuditGroup, type AuditPreview, type AuditReport, type CheckStatus, type RecommendedService } from "./types";

/**
 * The public one-page audit behind /tools/free-seo-audit. Reads the HTML a crawler receives first
 * (no JavaScript is run), plus robots.txt and the sitemap, and reports only what it can see there.
 */

export type AuditFailure = FetchFailure | "blocked" | "status" | "not_html";
export class AuditError extends Error {
  constructor(public readonly reason: AuditFailure, public readonly status?: number) {
    super(reason);
  }
}

/** "example.com", "www.example.com/shop" or a full URL → a normalised URL, or null when it is not a website address. */
export function normaliseUrl(raw: string): string | null {
  const s = raw.trim();
  if (!s || s.length > 300 || /\s/.test(s)) return null;
  try {
    const u = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(s) ? s : `https://${s}`);
    if (!/^https?:$/.test(u.protocol) || !/\.[a-z\d-]{2,}$/i.test(u.hostname) || u.username || u.password) return null;
    u.hash = "";
    return u.href;
  } catch {
    return null;
  }
}

function schemaTypes(blocks: string[]) {
  const types: string[] = [];
  let invalid = 0;
  const walk = (node: unknown, depth = 0) => {
    if (!node || typeof node !== "object" || depth > 40) return;
    if (Array.isArray(node)) return node.forEach((n) => walk(n, depth + 1));
    const o = node as Record<string, unknown>;
    if (o["@type"]) types.push(...[o["@type"]].flat().map(String));
    Object.values(o).forEach((v) => walk(v, depth + 1));
  };
  for (const block of blocks) {
    try {
      walk(JSON.parse(block));
    } catch {
      invalid++;
    }
  }
  return { types: [...new Set(types)], invalid };
}

const BUSINESS = /Organization|LocalBusiness|Corporation|Store|Restaurant|ProfessionalService|RealEstateAgent|MedicalBusiness|MedicalClinic|Dentist|Physician|LegalService|Attorney|Hotel|LodgingBusiness|HomeAndConstructionBusiness|FinancialService|AutoDealer|AutoRepair|TravelAgency|School|CollegeOrUniversity|HealthAndBeautyBusiness|BeautySalon/;
const QUESTION = /^(how|what|why|which|when|where|who|is|are|can|do|does|should|will)\b.*|.*\?$/i;

type Extra = { robots: FetchedPage | null; sitemap: FetchedPage | null; httpUrl: string | null };

export function runChecks(page: FetchedPage, extra: Extra): AuditCheck[] {
  const checks: AuditCheck[] = [];
  const add = (group: AuditGroup, id: string, weight: number, status: CheckStatus, title: string, finding: string, fix = "") => checks.push({ id, group, weight, status, title, finding, fix: status === "pass" ? "" : fix });

  const html = page.body;
  const doc = parsePage(html);
  const words = doc.text.split(" ").filter(Boolean).length;
  const metas = doc.tags.meta;
  const meta = (name: string) => {
    const tag = metas.find((t) => (attr(t, "name") || attr(t, "property")).toLowerCase() === name);
    return tag ? attr(tag, "content") : "";
  };
  const links = doc.tags.link;
  const anchors = doc.tags.a.map((t) => attr(t, "href"));

  /* ── Found on Google ── */
  const https = page.url.startsWith("https:");
  const redirectsToHttps = extra.httpUrl === null ? null : extra.httpUrl.startsWith("https:");
  if (!https) add("google", "https", 10, "fail", "The site is not on HTTPS", "The page opened over http, so browsers label it as not secure.", "Install an SSL certificate and redirect every http address to https with a permanent redirect.");
  else if (redirectsToHttps === false) add("google", "https", 10, "warn", "The http address does not move to https", "The site works on https, but the old http address still opens separately.", "Add a permanent (301) redirect from http to https so visitors and search engines land on one version.");
  else add("google", "https", 10, "pass", "The site is on HTTPS", "The page is served over a secure connection.");

  const noindex = [meta("robots"), meta("googlebot"), String(page.headers["x-robots-tag"] ?? "")].some((v) => /noindex|\bnone\b/i.test(v));
  add("google", "index", 14, noindex ? "fail" : "pass", noindex ? "The page tells Google not to list it" : "Google is allowed to list the page", noindex ? "A noindex instruction was found, so this page cannot appear in search results." : "No noindex instruction was found.", "Remove noindex from the robots meta tag or X-Robots-Tag header, then request indexing in Google Search Console.");

  const robotsTxt = extra.robots?.status === 200 && !/<html/i.test(extra.robots.body) ? extra.robots.body : "";
  const path = new URL(page.url).pathname;
  const googleOk = robotsAllows(robotsTxt, "Googlebot", path);
  add("google", "robots", 12, googleOk ? "pass" : "fail", googleOk ? "Googlebot is allowed in" : "robots.txt blocks Google", googleOk ? "robots.txt does not stop Google from reading this page." : "robots.txt tells Googlebot not to read this page.", "Remove the Disallow rule that covers this page from robots.txt.");

  const title = doc.title;
  if (!title) add("google", "title", 12, "fail", "No page title", "The page has no title tag, which is the headline Google usually shows.", "Write a title of about 50 to 60 characters that names the main service and the place you serve.");
  else if (title.length < 20 || title.length > 70) add("google", "title", 12, "warn", title.length < 20 ? "The page title is too short to say what you do" : "The page title is likely to be cut off", `The title is ${title.length} characters: “${title.slice(0, 110)}”.`, "Rewrite it to about 50 to 60 characters, with the main service first and the brand name last.");
  else add("google", "title", 12, "pass", "The page title is a good length", `“${title}” (${title.length} characters).`);

  const description = meta("description");
  if (!description) add("google", "description", 7, "fail", "No meta description", "Google has to pick its own text for your search result.", "Write 140 to 160 characters that say who you help, what they get and what to do next.");
  else if (description.length < 70 || description.length > 170) add("google", "description", 7, "warn", description.length < 70 ? "The meta description is very short" : "The meta description is too long", `It is ${description.length} characters.`, "Aim for 140 to 160 characters, with the benefit in the first half.");
  else add("google", "description", 7, "pass", "The meta description is a good length", `It is ${description.length} characters.`);

  const h1 = doc.headings.filter((h) => h.tag === "h1").map((h) => h.text);
  if (!h1.length) add("google", "h1", 8, "fail", "No main heading (H1)", "No H1 with text was found in the page Google receives.", "Add one H1 that says, in the buyer's words, what the business does.");
  else if (h1.length > 1) add("google", "h1", 8, "warn", `${h1.length} main headings compete with each other`, `First two: “${h1[0].slice(0, 80)}” and “${h1[1].slice(0, 80)}”.`, "Keep one H1 for the main topic and turn the others into H2 headings.");
  else add("google", "h1", 8, "pass", "One clear main heading", `“${h1[0].slice(0, 140)}”.`);

  const viewport = Boolean(meta("viewport"));
  add("google", "mobile", 10, viewport ? "pass" : "fail", viewport ? "Set up for mobile screens" : "Not set up for mobile screens", viewport ? "A viewport tag was found." : "No viewport tag was found, so phones show a shrunken desktop page.", "Add a viewport meta tag and check the layout on a phone.");

  const canonicalTag = links.find((t) => /(^|\s)canonical(\s|$)/i.test(attr(t, "rel")));
  add("google", "canonical", 5, canonicalTag ? "pass" : "warn", canonicalTag ? "A preferred address is set" : "No canonical address", canonicalTag ? "A canonical tag was found." : "Copies of this page, such as links with tracking codes, may be treated as separate pages.", "Add a canonical link tag that points to the page's own clean address.");

  const sitemapOk = extra.sitemap?.status === 200 && /<(urlset|sitemapindex)\b/i.test(extra.sitemap.body);
  add("google", "sitemap", 6, sitemapOk ? "pass" : "warn", sitemapOk ? "A sitemap was found" : "No sitemap found", sitemapOk ? `Found at ${extra.sitemap!.url}.` : "No working XML sitemap was found in robots.txt or at /sitemap.xml.", "Publish an XML sitemap, name it in robots.txt and submit it in Google Search Console.");

  const images = doc.tags.img;
  const noAlt = images.filter((t) => !/\salt(\s|=|>|\/)/i.test(t)).length;
  if (images.length) add("google", "alt", 4, noAlt === 0 ? "pass" : "warn", noAlt === 0 ? "Images carry alt text" : `${noAlt} of ${images.length} images have no alt text`, noAlt === 0 ? `All ${images.length} images have an alt attribute.` : "Google Images and screen readers cannot tell what these images show.", "Describe each meaningful image in a few plain words, and give decorative images an empty alt.");

  if (page.ms > 1800) add("google", "speed", 12, "fail", "The server is slow to answer", `The first byte took ${(page.ms / 1000).toFixed(1)} seconds from our server.`, "Check hosting, caching and heavy plugins, and put the site behind a CDN. Then test Core Web Vitals in PageSpeed Insights.");
  else if (page.ms > 800) add("google", "speed", 12, "warn", "The server answer could be faster", `The first byte took ${(page.ms / 1000).toFixed(1)} seconds from our server.`, "Turn on page caching and a CDN, then test Core Web Vitals in PageSpeed Insights.");
  else add("google", "speed", 12, "pass", "The server answers quickly", `The first byte took ${page.ms} milliseconds from our server.`);

  /* ── Readable by AI search ── */
  const aiBots = [["OAI-SearchBot", "ChatGPT Search"], ["PerplexityBot", "Perplexity"], ["Bingbot", "Bing and Copilot"]] as const;
  const shut = aiBots.filter(([bot]) => !robotsAllows(robotsTxt, bot, path)).map(([, label]) => label);
  add("ai", "ai-bots", 25, shut.length ? "fail" : "pass", shut.length ? `robots.txt shuts out ${shut.join(", ")}` : "AI search crawlers are allowed in", shut.length ? "These services are told not to read the page, so they are unlikely to use it as a source." : "ChatGPT Search, Perplexity and Bing are not blocked in robots.txt.", "Allow OAI-SearchBot, PerplexityBot and Bingbot in robots.txt. You can still block training crawlers such as GPTBot separately.");

  if (words < 120) add("ai", "content", 25, "fail", "Almost no text without JavaScript", `Only ${words} words are in the page as first delivered. Many AI crawlers do not run JavaScript.`, "Render the main copy on the server so services, places and answers are in the HTML itself.");
  else if (words < 300) add("ai", "content", 25, "warn", "Little text for search and AI to quote", `The page delivers ${words} words before JavaScript runs.`, "Add plain copy that says what you sell, who it is for, where you work and how it works.");
  else add("ai", "content", 25, "pass", "The copy is readable without JavaScript", `The page delivers ${words.toLocaleString("en-US")} words in its HTML.`);

  const schema = schemaTypes(doc.jsonLd);
  const business = schema.types.filter((t) => BUSINESS.test(t));
  if (business.length) add("ai", "schema", 22, "pass", "Business details are marked up", `Structured data found: ${business.slice(0, 4).join(", ")}.`);
  else add("ai", "schema", 22, schema.types.length ? "warn" : "fail", schema.types.length ? "Structured data does not describe the business" : "No structured data", schema.types.length ? `Found ${schema.types.slice(0, 5).join(", ")}, but nothing that states who the business is.` : schema.invalid ? "A structured data block exists, but it is not valid JSON." : "No JSON-LD was found that states your name, address, phone and services.", "Add Organization or LocalBusiness JSON-LD with the same name, address and phone as your Google Business Profile.");

  const headings = doc.headings.filter((h) => h.tag !== "h1").map((h) => h.text.slice(0, 200));
  const questions = headings.filter((h) => QUESTION.test(h));
  add("ai", "questions", 16, questions.length >= 2 ? "pass" : "warn", questions.length >= 2 ? "The page answers buyer questions" : "Buyer questions are not answered on the page", questions.length ? `Question headings found: ${questions.length}, such as “${questions[0].slice(0, 90)}”.` : "No headings phrased as a question were found.", "Add the questions buyers ask on calls and WhatsApp as headings, each with a direct answer of two or three sentences.");

  const og = Boolean(meta("og:title") && meta("og:image"));
  add("ai", "sharing", 12, og ? "pass" : "warn", og ? "Links preview properly when shared" : "Shared links have no proper preview", og ? "Open Graph title and image were found." : "The Open Graph title or image is missing, so links on WhatsApp and Facebook look plain.", "Add og:title, og:description and a 1200 by 630 og:image.");

  /* ── Turning visitors into leads ── */
  const whatsapp = anchors.some((h) => /wa\.me|api\.whatsapp\.com|whatsapp:/i.test(h));
  const phone = anchors.some((h) => /^tel:/i.test(h));
  add("leads", "contact", 30, whatsapp || phone ? "pass" : "fail", whatsapp || phone ? "Visitors can reach you in one tap" : "No tap-to-call or WhatsApp link", whatsapp || phone ? `Found: ${[whatsapp && "WhatsApp", phone && "phone"].filter(Boolean).join(" and ")} link.` : "No phone or WhatsApp link was found in the page's HTML.", "Put a WhatsApp or call button at the top of the page and keep it visible on mobile.");

  const form = doc.tags.form.some((t) => !/search/i.test(t));
  const formEmbed = /calendly\.com|leadconnectorhq|hsforms|typeform\.com|jotform|forms\.gle|docs\.google\.com\/forms|klaviyo/i.test(html);
  const contactLink = anchors.some((h) => /contact|quote|book|appointment|enquir|inquir|consult|get-started|checkout|\/cart/i.test(h));
  add("leads", "form", 28, form || formEmbed ? "pass" : contactLink ? "warn" : "fail", form || formEmbed ? "There is a form or booking tool" : contactLink ? "The form is a click away" : "No way to leave an enquiry", form || formEmbed ? "A form or booking tool was found on this page." : contactLink ? "This page links to a contact or booking page but has no form of its own." : "No form, booking tool or contact link was found in the page's HTML.", "Add a short form here that asks for a name, one contact detail and what the visitor needs.");

  const analytics = /googletagmanager\.com|google-analytics\.com|gtag\(|clarity\.ms|plausible\.io|GTM-[A-Z\d]{4,}/i.test(html);
  add("leads", "analytics", 24, analytics ? "pass" : "fail", analytics ? "Visits are being measured" : "No visitor tracking found", analytics ? "An analytics or tag manager script was found." : "No Google Analytics, Tag Manager or similar script was found, so you cannot see which channel brings leads.", "Install GA4 through Google Tag Manager and record each form, call and WhatsApp click as a key event.");

  const pixel = /connect\.facebook\.net|fbq\(|googleadservices|AW-\d{6,}|analytics\.tiktok\.com|snap\.licdn\.com/i.test(html);
  const tagManager = /googletagmanager\.com\/(gtm|ns)|GTM-[A-Z\d]{4,}/i.test(html);
  // A tag manager can load ad pixels later, which the HTML does not show, so nothing is claimed in that case.
  if (pixel || !tagManager) add("leads", "pixel", 18, pixel ? "pass" : "warn", pixel ? "Ad platforms can learn from visits" : "No ad pixel found", pixel ? "An ad platform tag was found." : "No Meta, Google Ads, TikTok or LinkedIn tag was found, so past visitors cannot be reached again with ads.", "If you run ads or plan to, install the Meta Pixel and Google Ads tag and send leads as conversions.");

  return checks;
}

const credit: Record<CheckStatus, number> = { pass: 1, warn: 0.5, fail: 0 };
function scoreOf(checks: AuditCheck[]) {
  const total = checks.reduce((n, c) => n + c.weight, 0);
  return total ? Math.round((checks.reduce((n, c) => n + c.weight * credit[c.status], 0) / total) * 100) : 0;
}

const services: Record<AuditGroup | "all", RecommendedService> = {
  google: { key: "seo", name: "SEO", path: "/services/seo", reason: "The biggest gap is in how Google reads and lists this page." },
  ai: { key: "ai-seo-aeo", name: "AI SEO and AEO", path: "/services/ai-seo-aeo", reason: "The biggest gap is in what AI search can read and quote from this page." },
  leads: { key: "conversion", name: "Landing pages and conversion", path: "/services/conversion", reason: "The biggest gap is after the click: visitors have too few ways to become leads, or nobody is measuring them." },
  all: { key: "digital-marketing", name: "Full Stack Digital Marketing", path: "/services/digital-marketing", reason: "More than one area is leaking, so fixing search alone would send more people to a page that still loses them." },
};

export function buildReport(page: FetchedPage, extra: Extra): AuditReport {
  const checks = runChecks(page, extra);
  const groups = (Object.keys(groupLabels) as AuditGroup[]).map((id) => ({ id, label: groupLabels[id], score: scoreOf(checks.filter((c) => c.group === id)) }));
  const weakest = [...groups].sort((a, b) => a.score - b.score);
  return {
    url: page.url,
    host: new URL(page.url).hostname.replace(/^www\./, ""),
    checkedAt: new Date().toISOString(),
    score: Math.round(groups.reduce((n, g) => n + g.score, 0) / groups.length),
    groups,
    checks,
    recommended: weakest[1].score < 65 ? services.all : services[weakest[0].id],
  };
}

const loss = (c: AuditCheck) => c.weight * (1 - credit[c.status]);

export function toPreview({ checks, ...rest }: AuditReport): AuditPreview {
  const problems = checks.filter((c) => c.status !== "pass").sort((a, b) => loss(b) - loss(a));
  return {
    ...rest,
    top: problems.slice(0, 3),
    locked: problems.slice(3).map(({ id, group, status, title }) => ({ id, group, status, title })),
    passed: checks.length - problems.length,
    total: checks.length,
  };
}

const TTL_MS = 10 * 60 * 1000;
const cache = new Map<string, { at: number; report: AuditReport }>();

/** Audits one page. Results are kept briefly per instance so unlocking the report does not fetch the site again. */
export async function auditPage(url: string): Promise<AuditReport> {
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.report;

  let page: FetchedPage;
  try {
    page = await safeFetch(url, { timeoutMs: 15_000 }).catch((e) => {
      // A site without a working certificate can still be audited on http, and the report says so.
      if (url.startsWith("https:") && e instanceof SafeFetchError && (e.reason === "tls" || e.reason === "connection")) return safeFetch(url.replace(/^https:/, "http:"), { timeoutMs: 10_000 });
      throw e;
    });
  } catch (e) {
    throw new AuditError(e instanceof SafeFetchError ? e.reason : "connection");
  }
  if ([401, 403, 429, 503].includes(page.status) || page.headers["cf-mitigated"] === "challenge") throw new AuditError("blocked", page.status);
  if (page.status !== 200) throw new AuditError("status", page.status);
  if (!/html/i.test(String(page.headers["content-type"] ?? "html")) || !/<(html|head|body|title)\b/i.test(page.body)) throw new AuditError("not_html");

  const origin = new URL(page.url).origin;
  const quiet = (u: string, maxBytes?: number) => safeFetch(u, { timeoutMs: 6_000, maxBytes }).catch(() => null);
  const [robots, http] = await Promise.all([quiet(`${origin}/robots.txt`, 512 * 1024), page.url.startsWith("https:") ? quiet(`http://${new URL(page.url).hostname}/`) : null]);
  const declared = robots?.status === 200 ? sitemapFromRobots(robots.body) : undefined;
  let sitemap = await quiet(declared ?? `${origin}/sitemap.xml`, 20 * 1024 * 1024);
  if (declared && sitemap?.status !== 200) sitemap = await quiet(`${origin}/sitemap.xml`, 20 * 1024 * 1024);

  const report = buildReport(page, { robots, sitemap, httpUrl: http?.url ?? null });
  if (cache.size >= 200) cache.delete(cache.keys().next().value!);
  cache.set(url, { at: Date.now(), report });
  return report;
}

export function auditErrorMessage(e: AuditError): string {
  switch (e.reason) {
    case "dns":
      return "We could not find that website. Check the spelling of the address.";
    case "address":
      return "That address cannot be checked. Please enter a public website.";
    case "timeout":
      return "The website took too long to answer, so the audit could not finish. That is worth fixing in itself. Please try again in a minute.";
    case "tls":
    case "connection":
      return "We could not open a connection to that website. Check that it is online and try again.";
    case "blocked":
      return "This website blocks automated visits, so we could not read it. Book a call and we will review it by hand.";
    case "status":
      return `That page answered with error ${e.status}. Try the home page address instead.`;
    case "redirects":
      return "That address keeps redirecting in a loop, so neither we nor Google can open it.";
    case "too_large":
      return "That page is too large for this tool to read.";
    case "not_html":
      return "That address is not a web page. Try the home page address instead.";
  }
}

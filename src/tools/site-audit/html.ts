/**
 * One forward pass over a page's HTML. The page comes from a stranger, so nothing here backtracks
 * or rescans: every step moves forward, and malformed markup ends the pass instead of slowing it.
 */

const decode = (s: string) =>
  s
    .replace(/&(?:#x27|#39|apos);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&(?:nbsp|#160);/gi, " ")
    .replace(/&amp;/gi, "&");
const clean = (parts: string[]) => decode(parts.join("")).replace(/\s+/g, " ").trim();

/** Attribute value from one opening tag; "" when it is missing. */
export function attr(tag: string, name: string) {
  const m = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>"']+))`, "i").exec(tag);
  return m ? decode(m[1] ?? m[2] ?? m[3] ?? "").trim() : "";
}

/** Elements whose content is not page text. */
const OPAQUE = new Set(["script", "style", "template", "svg", "noscript", "textarea", "iframe"]);
const HEADINGS = new Set(["h1", "h2", "h3", "h4", "summary", "dt"]);
const KEPT = new Set(["meta", "link", "a", "img", "form"]);

export type ParsedPage = {
  title: string;
  headings: { tag: string; text: string }[];
  text: string;
  jsonLd: string[];
  tags: Record<"meta" | "link" | "a" | "img" | "form", string[]>;
};

export function parsePage(html: string): ParsedPage {
  const lower = html.toLowerCase();
  const tags: ParsedPage["tags"] = { meta: [], link: [], a: [], img: [], form: [] };
  const headings: ParsedPage["headings"] = [];
  const jsonLd: string[] = [];
  const text: string[] = [];
  let heading: { tag: string; parts: string[] } | null = null;
  let title = "";
  let inBody = !lower.includes("<body");
  let pos = 0;

  const addText = (s: string) => {
    if (!s || !inBody) return;
    text.push(s);
    heading?.parts.push(s);
  };

  while (pos < html.length) {
    const lt = html.indexOf("<", pos);
    if (lt === -1) {
      addText(html.slice(pos));
      break;
    }
    addText(html.slice(pos, lt));
    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt + 4);
      if (end === -1) break;
      pos = end + 3;
      continue;
    }
    const name = /^<\/?([a-z][a-z\d-]*)/.exec(lower.slice(lt, lt + 40))?.[1];
    if (!name && !/^<[!?]/.test(html.slice(lt, lt + 2))) {
      addText("<");
      pos = lt + 1;
      continue;
    }
    const gt = html.indexOf(">", lt);
    if (gt === -1) break;
    pos = gt + 1;
    if (!name) continue;
    const closing = html[lt + 1] === "/";
    const raw = html.slice(lt, Math.min(gt + 1, lt + 4000));

    if (closing) {
      if (heading?.tag === name) {
        const t = clean(heading.parts);
        if (t) headings.push({ tag: name, text: t });
        heading = null;
      }
    } else if (name === "body") inBody = true;
    else if (name === "title" || OPAQUE.has(name)) {
      if (!raw.endsWith("/>")) {
        const end = lower.indexOf(`</${name}`, pos);
        if (end === -1) break;
        if (name === "title") title ||= clean([html.slice(pos, end)]);
        else if (name === "script" && /application\/ld\+json/i.test(raw)) jsonLd.push(html.slice(pos, end));
        const close = html.indexOf(">", end);
        if (close === -1) break;
        pos = close + 1;
      }
    } else if (HEADINGS.has(name)) heading = { tag: name, parts: [] };
    else if (KEPT.has(name)) tags[name as keyof typeof tags].push(raw);
    // A tag separates words: "<li>One</li><li>Two</li>" is two words.
    addText(" ");
  }
  return { title, headings, text: clean(text), jsonLd, tags };
}

type Rule = { allow: boolean; pattern: string };

/** Minimal robots.txt reader (RFC 9309): is `path` allowed for `agent`? */
export function robotsAllows(robotsTxt: string, agent: string, path = "/"): boolean {
  const groups: { agents: string[]; rules: Rule[] }[] = [];
  let current: { agents: string[]; rules: Rule[] } | null = null;
  let lastWasAgent = false;
  for (const raw of robotsTxt.split(/\r?\n/)) {
    const m = /^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i.exec(raw.replace(/#.*$/, ""));
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === "user-agent") {
      if (!current || !lastWasAgent) groups.push((current = { agents: [], rules: [] }));
      current.agents.push(m[2].toLowerCase());
      lastWasAgent = true;
    } else if (key === "allow" || key === "disallow") {
      lastWasAgent = false;
      // An empty Disallow means "nothing is disallowed".
      if (current && m[2]) current.rules.push({ allow: key === "allow", pattern: m[2] });
    }
  }
  const name = agent.toLowerCase();
  const own = groups.filter((g) => g.agents.includes(name));
  const rules = (own.length ? own : groups.filter((g) => g.agents.includes("*"))).flatMap((g) => g.rules);
  // The longest matching pattern wins; on a tie, allow wins.
  let best: Rule | null = null;
  for (const r of rules) {
    if (!matches(r.pattern, path)) continue;
    if (!best || r.pattern.length > best.pattern.length || (r.pattern.length === best.pattern.length && r.allow)) best = r;
  }
  return best ? best.allow : true;
}

/** Wildcard match without building a RegExp from a stranger's file. */
function matches(pattern: string, path: string): boolean {
  const anchored = pattern.endsWith("$");
  const parts = (anchored ? pattern.slice(0, -1) : pattern).split("*");
  if (!path.startsWith(parts[0])) return false;
  let pos = parts[0].length;
  for (const part of parts.slice(1)) {
    const at = path.indexOf(part, pos);
    if (at === -1) return false;
    pos = at + part.length;
  }
  return !anchored || pos === path.length || (parts.length > 1 && path.endsWith(parts[parts.length - 1]));
}

export const sitemapFromRobots = (robotsTxt: string) => /^\s*sitemap\s*:\s*(\S+)/im.exec(robotsTxt)?.[1];

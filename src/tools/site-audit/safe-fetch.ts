/**
 * Fetches a URL typed by a stranger, with the platform's own fetch so it runs on Cloudflare Workers.
 *
 * Safety: only http(s) on ports 80/443, no credentials in the URL, IP literals must be public, and
 * every redirect hop is checked again (redirects are followed by hand). On Cloudflare the Worker runs
 * with the `global_fetch_strictly_public` compatibility flag, so a hostname that resolves to a
 * private or internal address is refused by the runtime itself (no DNS rebinding gap).
 */

export type FetchFailure = "address" | "dns" | "timeout" | "tls" | "connection" | "redirects" | "too_large";

export class SafeFetchError extends Error {
  constructor(public readonly reason: FetchFailure) {
    super(reason);
  }
}

/* ───────── Public address check for IP literals ───────── */

function ipv4ToInt(ip: string): number | null {
  const m = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  if (parts.some((p) => p > 255)) return null;
  return ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
}

const BLOCKED4: [string, number][] = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15],
  ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
];

function isIPv4(ip: string) {
  return ipv4ToInt(ip) !== null;
}

function isIPv6(ip: string) {
  return ip.includes(":") && /^[0-9a-f:.]+$/i.test(ip);
}

export function isPublicAddress(ip: string): boolean {
  const v4 = ipv4ToInt(ip);
  if (v4 !== null) {
    return !BLOCKED4.some(([net, bits]) => {
      const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
      return ((v4 & mask) >>> 0) === ((ipv4ToInt(net)! & mask) >>> 0);
    });
  }
  if (isIPv6(ip)) {
    const first = parseInt(ip.split(":")[0] || "0", 16);
    // Only global unicast 2000::/3, minus Teredo (2001::/32), documentation (2001:db8::/32) and 6to4 (2002::/16).
    if ((first & 0xe000) !== 0x2000) return false;
    const lower = ip.toLowerCase();
    if (first === 0x2002) return false;
    if (/^2001:(0{0,4}):/.test(lower) || /^2001:0?db8:/.test(lower)) return false;
    return true;
  }
  return false;
}

function assertAllowed(url: URL) {
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new SafeFetchError("address");
  if (url.username || url.password) throw new SafeFetchError("address");
  if (url.port && url.port !== "80" && url.port !== "443") throw new SafeFetchError("address");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if ((isIPv4(host) || isIPv6(host)) && !isPublicAddress(host)) throw new SafeFetchError("address");
  if (/^(localhost|.*\.localhost|.*\.local|.*\.internal)$/i.test(host)) throw new SafeFetchError("address");
}

export type FetchedPage = {
  url: string;
  status: number;
  headers: Record<string, string | undefined>;
  body: string;
  bytes: number;
  /** Time to the first byte of the final response, without redirects. */
  ms: number;
};

const USER_AGENT = "Mozilla/5.0 (compatible; MadvertSiteAudit/1.0; +https://madvertlabs.com/tools/free-seo-audit)";

function classify(e: unknown): SafeFetchError {
  if (e instanceof SafeFetchError) return e;
  const name = (e as Error)?.name ?? "";
  const msg = String((e as Error)?.message ?? "");
  if (name === "AbortError" || name === "TimeoutError" || /timed? ?out|abort/i.test(msg)) return new SafeFetchError("timeout");
  if (/dns|not resolve|ENOTFOUND|EAI_AGAIN|name not resolved/i.test(msg)) return new SafeFetchError("dns");
  if (/tls|ssl|certificate|handshake/i.test(msg)) return new SafeFetchError("tls");
  if (/private|internal|prohibited|not allowed|strictly public/i.test(msg)) return new SafeFetchError("address");
  return new SafeFetchError("connection");
}

async function readCapped(res: Response, maxBytes: number): Promise<{ body: string; bytes: number }> {
  if (!res.body) return { body: "", bytes: 0 };
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    // fetch decompresses for us, so this counts decoded bytes and a small compressed file cannot expand without limit.
    if (size > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new SafeFetchError("too_large");
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    all.set(c, offset);
    offset += c.byteLength;
  }
  return { body: new TextDecoder("utf-8").decode(all), bytes: size };
}

async function once(url: URL, signal: AbortSignal, maxBytes: number): Promise<FetchedPage> {
  const started = performance.now();
  let res: Response;
  try {
    res = await fetch(url.href, {
      method: "GET",
      redirect: "manual",
      signal,
      headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/xhtml+xml,text/plain,application/xml;q=0.9,*/*;q=0.5", "Accept-Language": "en" },
    });
  } catch (e) {
    throw classify(e);
  }
  const ms = Math.round(performance.now() - started);
  const headers: Record<string, string | undefined> = {};
  res.headers.forEach((v, k) => (headers[k.toLowerCase()] = v));
  if (res.status >= 300 && res.status < 400) {
    await res.body?.cancel().catch(() => {});
    return { url: url.href, status: res.status, headers, body: "", bytes: 0, ms };
  }
  try {
    const { body, bytes } = await readCapped(res, maxBytes);
    return { url: url.href, status: res.status, headers, body, bytes, ms };
  } catch (e) {
    throw classify(e);
  }
}

/** GET with at most 5 redirects. Any HTTP status resolves; only network and safety problems throw. */
export async function safeFetch(input: string, { timeoutMs = 10_000, maxBytes = 4 * 1024 * 1024 } = {}): Promise<FetchedPage> {
  const signal = AbortSignal.timeout(timeoutMs);
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw new SafeFetchError("address");
  }
  for (let hop = 0; hop <= 5; hop++) {
    assertAllowed(url);
    const page = await once(url, signal, maxBytes);
    const location = page.headers.location;
    if (page.status < 300 || page.status >= 400 || !location) return page;
    try {
      url = new URL(location, url);
    } catch {
      throw new SafeFetchError("connection");
    }
  }
  throw new SafeFetchError("redirects");
}

import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import { request as httpRequest, type IncomingMessage } from "node:http";
import { request as httpsRequest } from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";
import type { Readable } from "node:stream";
import { createBrotliDecompress, createGunzip, createInflate } from "node:zlib";

/**
 * Fetches a URL typed by a stranger. The address is checked inside the socket's own DNS lookup, so
 * the IP that was approved is the IP that is connected to (no gap for DNS rebinding), and every
 * redirect hop goes through the same check. Only public addresses on ports 80 and 443 are reachable.
 */

const blocked4 = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15],
  ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const) blocked4.addSubnet(net, bits, "ipv4");

const global6 = new BlockList();
global6.addSubnet("2000::", 3, "ipv6");
const blocked6 = new BlockList();
// Teredo, documentation and 6to4 ranges can embed or stand in for a private IPv4 address.
for (const [net, bits] of [["2001::", 32], ["2001:db8::", 32], ["2002::", 16]] as const) blocked6.addSubnet(net, bits, "ipv6");

export function isPublicAddress(ip: string): boolean {
  const family = isIP(ip);
  if (family === 4) return !blocked4.check(ip, "ipv4");
  if (family === 6) return global6.check(ip, "ipv6") && !blocked6.check(ip, "ipv6");
  return false;
}

export type FetchFailure = "address" | "dns" | "timeout" | "tls" | "connection" | "redirects" | "too_large";

export class SafeFetchError extends Error {
  constructor(public readonly reason: FetchFailure) {
    super(reason);
  }
}

const publicLookup: LookupFunction = (hostname, options, callback) => {
  dnsLookup(hostname, { ...options, all: true }, (err, addresses) => {
    if (err) return callback(err, "", 0);
    const list = addresses as LookupAddress[];
    // One private answer is enough to refuse the host.
    if (!list.length || list.some((a) => !isPublicAddress(a.address))) return callback(new SafeFetchError("address"), "", 0);
    if (options.all) return (callback as unknown as (e: null, a: LookupAddress[]) => void)(null, list);
    callback(null, list[0].address, list[0].family);
  });
};

function assertAllowed(url: URL) {
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new SafeFetchError("address");
  if (url.username || url.password) throw new SafeFetchError("address");
  if (url.port && url.port !== "80" && url.port !== "443") throw new SafeFetchError("address");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  // IP literals never reach the lookup function, so they are checked here.
  if (isIP(host) && !isPublicAddress(host)) throw new SafeFetchError("address");
}

export type FetchedPage = {
  url: string;
  status: number;
  headers: IncomingMessage["headers"];
  body: string;
  bytes: number;
  /** Time to the first byte of the final response, without redirects. */
  ms: number;
};

const USER_AGENT = "Mozilla/5.0 (compatible; MadvertSiteAudit/1.0; +https://madvertlabs.com/tools/free-seo-audit)";

function classify(e: unknown): SafeFetchError {
  if (e instanceof SafeFetchError) return e;
  const code = String((e as NodeJS.ErrnoException)?.code ?? "");
  if (/ENOTFOUND|EAI_AGAIN|ENODATA/.test(code)) return new SafeFetchError("dns");
  if (/CERT|TLS|SSL|SELF_SIGNED|UNABLE_TO/.test(code)) return new SafeFetchError("tls");
  if (/TIMEDOUT|ABORT/.test(code) || (e as Error)?.name === "AbortError" || (e as Error)?.name === "TimeoutError") return new SafeFetchError("timeout");
  return new SafeFetchError("connection");
}

function once(url: URL, signal: AbortSignal, maxBytes: number): Promise<FetchedPage> {
  return new Promise((resolve, reject) => {
    const started = performance.now();
    const fail = (e: unknown) => reject(classify(e));
    const req = (url.protocol === "https:" ? httpsRequest : httpRequest)(
      url,
      {
        lookup: publicLookup,
        agent: false,
        signal,
        headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/xhtml+xml,text/plain,application/xml;q=0.9,*/*;q=0.5", "Accept-Encoding": "gzip, br, deflate", "Accept-Language": "en" },
      },
      (res) => {
        const ms = Math.round(performance.now() - started);
        const done = (body: string, bytes: number) => resolve({ url: url.href, status: res.statusCode ?? 0, headers: res.headers, body, bytes, ms });
        if ((res.statusCode ?? 0) >= 300 && (res.statusCode ?? 0) < 400) {
          res.destroy();
          return done("", 0);
        }
        const encoding = String(res.headers["content-encoding"] ?? "").toLowerCase();
        const decoder = encoding === "br" ? createBrotliDecompress() : encoding === "gzip" ? createGunzip() : encoding === "deflate" ? createInflate() : null;
        const stream: Readable = decoder ? res.pipe(decoder) : res;
        const chunks: Buffer[] = [];
        let size = 0;
        res.on("error", fail);
        stream.on("error", fail);
        stream.on("data", (c: Buffer) => {
          size += c.length;
          // Counted after decompression, so a small compressed file cannot expand without limit.
          if (size > maxBytes) {
            req.destroy();
            stream.destroy();
            return reject(new SafeFetchError("too_large"));
          }
          chunks.push(c);
        });
        stream.on("end", () => done(Buffer.concat(chunks).toString("utf8"), size));
      },
    );
    req.on("error", fail);
    req.end();
  });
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

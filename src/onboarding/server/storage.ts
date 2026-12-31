import "server-only";
import { createReadStream, promises as fs } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { sign, safeEqual } from "./crypto";

/**
 * Private file storage for onboarding uploads.
 *
 * - `vercel-blob` (ONBOARDING_BLOB_READ_WRITE_TOKEN / BLOB_READ_WRITE_TOKEN, or ONBOARDING_BLOB_STORE_ID with OIDC): files are uploaded straight from the browser to a
 *   PRIVATE Vercel Blob store (no 4.5 MB function body limit) and read back server side only.
 * - `r2` (Cloudflare Workers with an R2 bucket bound as ONBOARDING_FILES): files are uploaded through the
 *   portal's upload route and written to the private bucket. Files stored earlier in Vercel Blob keep
 *   their `vercel-blob` driver and are still read from Blob while its token works.
 * - `local` (development): files are written under ONBOARDING_DATA_DIR/uploads.
 *
 * Files are never served from a public URL. Every download goes through /api/onboarding/files/:id,
 * which checks the caller (client token, delegate token or team session) or a short-lived signed URL.
 */

export type StorageDriver = "local" | "vercel-blob" | "r2" | "unconfigured";
export type ObjectDriver = "local" | "vercel-blob" | "r2";

type R2Like = {
  put(key: string, value: ArrayBuffer | Uint8Array | ReadableStream, opts?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  get(key: string): Promise<{ body: ReadableStream; size: number; httpMetadata?: { contentType?: string } } | null>;
  head(key: string): Promise<{ size: number; httpMetadata?: { contentType?: string } } | null>;
  delete(key: string): Promise<void>;
};

/** The private R2 bucket bound to the Worker (Cloudflare only). */
export function r2Bucket(): R2Like | null {
  const c = (globalThis as unknown as Record<symbol, { env?: Record<string, unknown> } | undefined>)[Symbol.for("__cloudflare-context__")];
  return (c?.env?.ONBOARDING_FILES as R2Like | undefined) ?? null;
}

/** A dedicated private store (Vercel prefix "ONBOARDING_BLOB") wins over the project's default store. */
export const blobToken = () => process.env.ONBOARDING_BLOB_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN || undefined;

/**
 * Stores connected the newer way only expose a store id and authenticate with Vercel OIDC.
 * The id is always passed explicitly so the project's default BLOB_STORE_ID (the main site's
 * public store) is never used for client files.
 */
export const blobStoreId = () => (blobToken() ? undefined : process.env.ONBOARDING_BLOB_STORE_ID || undefined);

/** Credentials for every @vercel/blob call: a read-write token, or OIDC scoped to the onboarding store. */
export const blobAuth = (): { token?: string; storeId?: string } => {
  const token = blobToken();
  return token ? { token } : { storeId: blobStoreId() };
};

export function storageDriver(): StorageDriver {
  if (r2Bucket()) return "r2";
  if (blobToken() || blobStoreId()) return "vercel-blob";
  const onWorkers = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
  return process.env.VERCEL || onWorkers ? "unconfigured" : "local";
}

const root = () => path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.ONBOARDING_DATA_DIR ?? ".data", "uploads");

export function safeName(name: string) {
  const base = name.normalize("NFKD").replace(/[^\w.\- ]+/g, "").replace(/\s+/g, "-").slice(-120);
  return base.replace(/^\.+/, "") || "file";
}

/** Storage keys live under onboarding/{onboardingId}/{folder}/... so one client's files never share a prefix with another's. */
export const keyPrefix = (onboardingId: string) => `onboarding/${onboardingId}/`;

export async function putLocal(key: string, data: Buffer) {
  const file = path.join(root(), key);
  if (!file.startsWith(root() + path.sep)) throw new Error("Invalid key");
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, data, { mode: 0o600 });
}

/** Writes an uploaded file with the active server-side driver (local disk or R2). */
export async function putObject(key: string, data: Buffer | Uint8Array, contentType?: string): Promise<"local" | "r2"> {
  const bucket = r2Bucket();
  if (bucket) {
    await bucket.put(key, data instanceof Uint8Array ? data : new Uint8Array(data), { httpMetadata: { contentType: contentType || "application/octet-stream" } });
    return "r2";
  }
  await putLocal(key, Buffer.from(data));
  return "local";
}

export async function readObject(key: string, driver: ObjectDriver): Promise<{ body: ReadableStream; size?: number } | null> {
  if (driver === "r2") {
    const obj = await r2Bucket()?.get(key);
    if (obj) return { body: obj.body, size: obj.size };
    // Keys saved before the move (e.g. guide screenshots) may still live in Vercel Blob.
    if (!blobToken() && !blobStoreId()) return null;
    driver = "vercel-blob";
  }
  if (driver === "local") {
    const file = path.join(root(), key);
    if (!file.startsWith(root() + path.sep)) return null;
    try {
      const st = await fs.stat(file);
      return { body: Readable.toWeb(createReadStream(file)) as unknown as ReadableStream, size: st.size };
    } catch {
      return null;
    }
  }
  const { get } = await import("@vercel/blob");
  const res = await get(key, { access: "private", ...blobAuth() });
  if (!res || !res.stream) return null;
  return { body: res.stream as ReadableStream, size: res.blob?.size ?? undefined };
}

export async function deleteObject(key: string, driver: ObjectDriver) {
  try {
    if (driver === "r2") await r2Bucket()?.delete(key);
    else if (driver === "local") await fs.rm(path.join(root(), key), { force: true });
    else {
      const { del } = await import("@vercel/blob");
      await del(key, blobAuth());
    }
  } catch (e) {
    console.error("[storage] delete failed", e);
  }
}

export async function headObject(key: string): Promise<{ size: number; contentType: string } | null> {
  try {
    const bucket = r2Bucket();
    if (bucket) {
      const h = await bucket.head(key);
      return h ? { size: h.size, contentType: h.httpMetadata?.contentType ?? "application/octet-stream" } : null;
    }
    const { head } = await import("@vercel/blob");
    const h = await head(key, blobAuth());
    return { size: h.size, contentType: h.contentType };
  } catch {
    return null;
  }
}

/* ───────── Signed URLs ───────── */

/** Short-lived URL for one file (used in admin views and PDFs). No secret value is in the URL, only an expiry and HMAC. */
export function signedFileUrl(assetId: string, ttlSec = 600) {
  const exp = Math.floor(Date.now() / 1000) + ttlSec;
  return `/api/onboarding/files/${assetId}?exp=${exp}&sig=${sign(`file:${assetId}:${exp}`)}`;
}

export function verifySignedFile(assetId: string, exp: string | null, sig: string | null) {
  if (!exp || !sig) return false;
  if (Number(exp) < Date.now() / 1000) return false;
  return safeEqual(sig, sign(`file:${assetId}:${exp}`));
}

/** Content types that must never render inline (script capable). */
export const forceDownload = (mime = "", name = "") => /svg|html|xml|javascript/i.test(mime) || /\.(svg|html?|xml|js)$/i.test(name);

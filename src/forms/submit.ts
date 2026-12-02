import { getAttribution } from "@/lib/attribution";

export type SubmitResult = { ok: boolean; error?: string; fields?: Record<string, string[]>; [k: string]: unknown };

async function readSubmitResult(res: Response): Promise<SubmitResult> {
  const data = await res.json().catch(() => null);
  if (res.ok && data?.ok === true) return data;
  return {
    ok: false,
    error: data?.error ?? "We could not confirm your submission. Please try again.",
    fields: data?.fields,
    code: data?.code,
  };
}

export async function postJson(url: string, body: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, attribution: getAttribution() }),
    });
    return await readSubmitResult(res);
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}

export async function postMultipart(url: string, body: Record<string, unknown>, file?: File | null): Promise<SubmitResult> {
  const fd = new FormData();
  fd.set("payload", JSON.stringify({ ...body, attribution: getAttribution() }));
  if (file) fd.set("file", file);
  try {
    const res = await fetch(url, { method: "POST", body: fd });
    return await readSubmitResult(res);
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}

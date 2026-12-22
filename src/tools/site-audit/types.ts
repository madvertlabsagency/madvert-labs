export type AuditGroup = "google" | "ai" | "leads";
export type CheckStatus = "pass" | "warn" | "fail";

export type AuditCheck = {
  id: string;
  group: AuditGroup;
  status: CheckStatus;
  /** Share of its group's score. */
  weight: number;
  /** One line that reads correctly for this status, e.g. "No meta description". */
  title: string;
  /** What was found on this page, in plain words. */
  finding: string;
  /** What to do about it. Empty for passed checks. */
  fix: string;
};

export type RecommendedService = { key: string; name: string; path: string; reason: string };

export type AuditReport = {
  url: string;
  host: string;
  checkedAt: string;
  score: number;
  groups: { id: AuditGroup; label: string; score: number }[];
  checks: AuditCheck[];
  recommended: RecommendedService;
};

/** What a visitor sees before leaving an email: scores, the three biggest leaks, and the titles of the rest. */
export type AuditPreview = Omit<AuditReport, "checks"> & {
  top: AuditCheck[];
  locked: { id: string; group: AuditGroup; status: CheckStatus; title: string }[];
  passed: number;
  total: number;
};

export const groupLabels: Record<AuditGroup, string> = {
  google: "Found on Google",
  ai: "Readable by AI search",
  leads: "Turning visitors into leads",
};

export const SITE_AUDIT_PATH = "/tools/free-seo-audit";
export const SITE_AUDIT_NAME = "Free SEO and AI Search Audit";
/** CRM source id: use it to trigger the matching follow-up. */
export const SITE_AUDIT_SOURCE = "tool_seo_audit";

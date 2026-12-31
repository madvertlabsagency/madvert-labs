import { unstable_cache } from "next/cache";
import { getReadClient } from "./client";
import { queries } from "./queries";
import {
  fallbackCaseStudies,
  fallbackFaqs,
  fallbackPortfolio,
  fallbackProof,
  fallbackResources,
  fallbackSettings,
  fallbackTeam,
  fallbackTestimonials,
} from "./fallback";
import type { CaseStudy, Faq, PortfolioProject, ProofItem, Resource, SiteSettings, TeamMember, Testimonial } from "@/types/content";

/** Cached for an hour and tagged, so the Sanity webhook (/api/revalidate) can refresh it on publish. */
function cms<A extends unknown[], R>(key: string, tags: string[], fn: (...args: A) => Promise<R>) {
  return unstable_cache(fn, ["cms", key], { revalidate: 3600, tags: ["cms", ...tags] });
}

/**
 * CMS access. Every reader is cached (unstable_cache, 1 hour) and tagged so the Sanity webhook
 * (/api/revalidate) can refresh content on publish. If Sanity is not configured, errors,
 * or returns nothing, the clearly marked local placeholders are used instead.
 */
async function fetchOr<T>(query: string, params: Record<string, unknown>, fallback: T, acceptEmpty = false): Promise<T> {
  const client = getReadClient();
  if (!client) return fallback;
  try {
    const data = await client.fetch<T>(query, params);
    if (data == null) return fallback;
    if (Array.isArray(data) && data.length === 0 && !acceptEmpty) return fallback;
    return data;
  } catch (err) {
    console.error("[cms] query failed, using fallback content", err);
    return fallback;
  }
}

export const getCaseStudies = cms("getCaseStudies", ["caseStudy"], async (): Promise<CaseStudy[]> => {
  return fetchOr(queries.caseStudies, {}, fallbackCaseStudies);
});

export const getCaseStudy = cms("getCaseStudy", ["caseStudy"], async (slug: string): Promise<CaseStudy | null> => {
  const all = await getCaseStudies();
  return all.find((c) => c.slug === slug) ?? null;
});

export const getResources = cms("getResources", ["resource"], async (): Promise<Resource[]> => {
  // Local lead magnets are the base; Sanity entries override by slug or are appended (new resources need no code).
  const cms = await fetchOr<Resource[]>(queries.resources, {}, [], true);
  const bySlug = new Map(fallbackResources.map((r) => [r.slug, r]));
  for (const r of cms) bySlug.set(r.slug, { ...(bySlug.get(r.slug) ?? {}), ...Object.fromEntries(Object.entries(r).filter(([, v]) => v != null)) } as Resource);
  return [...bySlug.values()];
});

export const getResource = cms("getResource", ["resource"], async (slug: string): Promise<Resource | null> => {
  const all = await getResources();
  return all.find((r) => r.slug === slug) ?? null;
});

export const getTestimonials = cms("getTestimonials", ["testimonial"], async (): Promise<Testimonial[]> => {
  return fetchOr(queries.testimonials, {}, fallbackTestimonials);
});

export const getTeam = cms("getTeam", ["teamMember"], async (): Promise<TeamMember[]> => {
  return fetchOr(queries.team, {}, fallbackTeam);
});

export const getFaqs = cms("getFaqs", ["faq"], async (scope: string): Promise<Faq[]> => {
  return fetchOr(queries.faqs, { scope }, fallbackFaqs[scope] ?? []);
});

export const getPortfolio = cms("getPortfolio", ["portfolioProject"], async (): Promise<PortfolioProject[]> => {
  return fetchOr(queries.portfolio, {}, fallbackPortfolio);
});

export const getProof = cms("getProof", ["proofItem"], async (): Promise<ProofItem[]> => {
  return fetchOr(queries.proof, {}, fallbackProof);
});

export const getSiteSettings = cms("getSiteSettings", ["siteSettings"], async (): Promise<SiteSettings> => {
  const data = await fetchOr<Partial<SiteSettings> | null>(queries.settings, {}, null);
  return {
    ...fallbackSettings,
    ...(data ?? {}),
    founderPhoto: data?.founderPhoto ?? fallbackSettings.founderPhoto,
    heroImage: data?.heroImage ?? fallbackSettings.heroImage,
    clientLogos: data?.clientLogos ?? [],
    certifications: data?.certifications ?? [],
  };
});

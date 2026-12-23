/**
 * Last material update of each fixed public page (ISO date).
 *
 * Feeds sitemap <lastmod> and IndexNow. Change a date ONLY when the page's content changes in a
 * way a reader would notice (new section, rewritten copy, new facts). Do not bump dates for
 * styling, refactors or dependency updates: search engines stop trusting lastmod that moves on
 * every deploy.
 */
export const pageDates: Record<string, string> = {
  "/": "2026-12-22",
  "/services": "2026-12-22",
  "/services/branding-marketing": "2026-10-18",
  "/services/client-acquisition": "2026-10-18",
  "/services/conversion": "2026-10-18",
  "/services/automation-revenue-systems": "2026-12-22",
  "/services/tech-product-development": "2026-10-18",
  "/services/digital-marketing": "2026-12-22",
  "/services/performance-marketing": "2026-10-23",
  "/services/b2b-lead-generation": "2026-10-27",
  "/services/real-estate-lead-generation-pakistan": "2026-12-22",
  "/services/meta-ads": "2026-12-22",
  "/services/google-ads": "2026-12-22",
  "/services/seo": "2026-12-22",
  "/services/ai-seo-aeo": "2026-10-23",
  "/services/social-media-management": "2026-12-22",
  "/services/web-development": "2026-10-18",
  "/services/app-development": "2026-10-18",
  "/services/ai-agents": "2026-10-23",
  "/digital-marketing-agency-karachi": "2026-12-22",
  "/industries": "2026-12-22",
  "/industries/real-estate": "2026-12-22",
  "/industries/solar-energy": "2026-10-23",
  "/industries/home-services": "2026-10-23",
  "/industries/ecommerce": "2026-10-23",
  "/about/facts": "2026-12-22",
  "/press": "2026-10-23",
  "/growth-systems": "2026-10-18",
  "/glossary": "2026-10-27",
  "/insights": "2026-12-23",
  "/tools/cost-per-qualified-lead-calculator": "2026-10-18",
  "/tools/profit-margin-roas-calculator": "2026-12-22",
  "/tools/free-seo-audit": "2026-12-22",
  "/studios": "2026-10-15",
  "/case-studies": "2026-10-15",
  "/resources": "2026-10-15",
  "/about": "2026-10-18",
  "/about/usama-abbas-dahri": "2026-10-18",
  "/contact": "2026-10-13",
  "/challenge": "2026-12-01",
  "/privacy": "2026-10-07",
  "/white-label-partnership": "2026-10-23",
  // Static export served from public/custom-patches (source: landing-source/).
  "/custom-patches": "2026-10-18",
  "/solar-leads": "2026-12-23",
  "/interior-design": "2026-12-22",
};

import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { serviceAliases } from "./src/lib/entities";

const securityHeaders = [
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** Funnel path on madvertlabs.com → the funnel's own deployment (repo madvertlabsagency/markhorpatches). */
const funnelProxies = [
  { path: "/markhorpatches", origin: (process.env.MARKHOR_FUNNEL_URL ?? "https://markhor-funnel.vercel.app").replace(/\/$/, "") },
];

/**
 * Case study PDFs point search engines to their HTML page (HTTP Link rel=canonical), so the full,
 * crawlable case study ranks instead of the PDF.
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://madvertlabs.com").replace(/\/$/, "");
const caseStudyPdfHeaders = readdirSync("public/case-studies", { withFileTypes: true })
  .filter((f) => f.isFile() && f.name.endsWith(".pdf"))
  .map((f) => f.name.slice(0, -4))
  .map((slug) => ({ source: `/case-studies/${slug}.pdf`, headers: [{ key: "Link", value: `<${SITE_URL}/case-studies/${slug}>; rel="canonical"` }] }));

const nextConfig: NextConfig = {
  // Cache Components ("use cache", partial prerendering) is off: on Cloudflare Workers (OpenNext) it
  // is not supported yet and server renders hang. CMS reads use unstable_cache instead (src/cms).
  cacheComponents: false,
  poweredByHeader: false,
  // Kept out of the Next bundle so OpenNext picks postgres' "workerd" build (cloudflare:sockets).
  // The Node build tries a TLS upgrade on node:net, which fails on Workers.
  serverExternalPackages: ["postgres"],
  // Two root layouts (marketing site + onboarding portal) need a global 404.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [40, 75, 85],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async rewrites() {
    return {
      // Client funnels deployed as their own Vercel projects, served under a path on this domain.
      // Each funnel is built with the same basePath, so its pages, assets and API routes all live
      // under that path on both domains.
      beforeFiles: funnelProxies.flatMap(({ path, origin }) => [
        { source: path, destination: `${origin}${path}` },
        { source: `${path}/:rest*`, destination: `${origin}${path}/:rest*` },
      ]),
      // The /custom-patches landing page is a static export in public/custom-patches (source: landing-source/).
      afterFiles: [{ source: "/custom-patches", destination: "/custom-patches/index.html" }],
    };
  },
  async redirects() {
    return [
      { source: "/case-studies/better-leads-not-more-leads", destination: "/case-studies", permanent: true },
      { source: "/case-studies/ads-working-follow-up-not", destination: "/case-studies", permanent: true },
      { source: "/case-studies/strong-business-weak-presence", destination: "/case-studies", permanent: true },
      { source: "/resources/seo-and-ai-search-guide", destination: "/resources/seo-ai-search-playbook", permanent: true },
      { source: "/resources/seo-ai-search-guide", destination: "/resources/seo-ai-search-playbook", permanent: true },
      { source: "/resources/madvert-studios-portfolio", destination: "/resources/madvert-studios-showreel", permanent: true },
      { source: "/white-label", destination: "/white-label-partnership", permanent: true },
      // One canonical host: www → apex.
      { source: "/:path*", has: [{ type: "host", value: "www.madvertlabs.com" }], destination: "https://madvertlabs.com/:path*", permanent: true },
      // Short service URLs → the one canonical page for each service.
      ...Object.entries(serviceAliases).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Private portal: never cached or indexed, and the bearer link never leaks through Referer.
      {
        source: "/(onboarding|ops|offer-builder|offer)/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
      { source: "/(onboarding|ops|offer-builder)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      ...caseStudyPdfHeaders,
      // API responses are never search results.
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

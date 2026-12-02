import { asset } from "./paths";

export const SITE = {
  name: "Madvert Labs",
  tagline: "Digital Marketing & Growth Systems",
  offer: "The Patch Capacity Partnership",
  /** Canonical URL of this landing page (it lives under a sub-path of the main site). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://madvertlabs.com/custom-patches",
  title: "Pre-Qualified Custom Patch RFQs | Madvert Labs",
  description:
    "Performance-based customer acquisition for established U.S. custom patch and embroidery manufacturers: qualified RFQs from $15 each, with ad spend included.",
  price: 15,
} as const;

export const BOOKING = { calendarUrl: "https://calendly.com/madvertlabsagency/30min" } as const;

/** The VSL, served from the page's own folder: /custom-patches/vsl.mp4 in production. */
export const VSL = {
  src: asset("/vsl.mp4"),
  poster: asset("/vsl-poster.webp"),
  width: 1920,
  height: 1080,
  /** Actual running time of the supplied file (95.5 s). */
  duration: "1:35",
  title: "The Madvert Labs Patches Partnership, explained",
} as const;

export const APPLY_HREF = "#apply";
export const BOOK_HREF = "#book-call";

export const NAV_LINKS = [
  { id: "how-it-works", label: "How It Works" },
  { id: "included", label: "What's Included" },
  { id: "pricing", label: "Pricing" },
  { id: "who-its-for", label: "Who It's For" },
  { id: "faq", label: "FAQ" },
] as const;

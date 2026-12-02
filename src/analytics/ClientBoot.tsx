"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { track } from "./track";
import type { AnalyticsEvent } from "./events";
import { captureAttribution, rememberCta } from "@/lib/attribution";

/**
 * One small client island that boots site-wide behaviour:
 * reveal observer, CTA click tracking (via data-track attributes), scroll milestones and attribution capture.
 */
export function ClientBoot() {
  const pathname = usePathname();

  // Reveal observer: watches every [data-reveal] node, including ones added after navigation.
  useEffect(() => {
    window.__madvertReady = true;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            // A data attribute, not a class: React does not reconcile unknown data attributes, so marking
            // elements before a late island hydrates cannot cause a hydration mismatch.
            e.target.setAttribute("data-revealed", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    // The first screen is already visible via CSS (no JS needed), so it is never touched. Everything
    // else is observed once the browser is idle, i.e. after late client islands have hydrated.
    const FIRST_SCREEN = "main > section:first-of-type [data-reveal], main > article > header [data-reveal]";
    const scan = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])").forEach((el) => {
        if (!el.matches(FIRST_SCREEN)) io.observe(el);
      });
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    idle(() => scan(document), { timeout: 1200 });
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => n instanceof HTMLElement && scan(n.parentNode ?? n));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Attribution on every route change. GA4 page views come from GA4 enhanced measurement (history changes),
  // so no manual page_view here (that would double count). GTM gets a virtual_page_view for its own triggers.
  const first = useRef(true);
  useEffect(() => {
    captureAttribution();
    if (pathname.startsWith("/services/") || pathname === "/studios") {
      track("service_page_view", { page_path: pathname, service: pathname.split("/").pop() });
    }
    if (first.current) {
      first.current = false;
      return;
    }
    window.dataLayer?.push({ event: "virtual_page_view", page_path: pathname, page_location: window.location.href });
    window.fbq?.("track", "PageView");
  }, [pathname]);

  // Click tracking for anything carrying data-track, plus automatic WhatsApp and email link tracking.
  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      const link = (ev.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const el = (ev.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (el?.dataset.track !== "whatsapp_click" && /^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)/i.test(href)) track("whatsapp_click", { href, page: window.location.pathname });
      if (el?.dataset.track !== "email_click" && href.startsWith("mailto:")) track("email_click", { href, page: window.location.pathname });
      if (!el) return;
      const event = el.dataset.track as AnalyticsEvent;
      const label = el.dataset.trackLabel ?? el.textContent?.trim() ?? "";
      rememberCta(label);
      track(event, { label, page: window.location.pathname, href: el.getAttribute("href") ?? undefined });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Scroll depth milestones per page.
  useEffect(() => {
    const marks = [50, 75, 90] as const;
    const hit = new Set<number>();
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max <= 0) return;
        const pct = (window.scrollY / max) * 100;
        for (const m of marks) {
          if (pct >= m && !hit.has(m)) {
            hit.add(m);
            track(`scroll_${m}`, { page_path: pathname });
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}

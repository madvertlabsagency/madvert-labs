import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist } from "next/font/google";
import "./landing.css";
import { ClientBoot } from "@/analytics/ClientBoot";
import { AnalyticsScripts } from "@/analytics/AnalyticsScripts";
import { JsonLd } from "@/components/seo/JsonLd";
import { schema } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Standalone landing pages (no site header, footer, chat widget or booking modal), in the same
 * visual style as /custom-patches. They share the site's analytics, attribution and lead handling.
 */
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

/**
 * Landing pages get paid traffic and are retargeted, so they always carry the Madvert Labs pixel
 * (the same default as /custom-patches). AnalyticsScripts already loads it when the variable is set.
 */
const FALLBACK_PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID ? null : "1410121457947973";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f2f7fd" };

export default function LandingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={geist.variable}>
      <head>
        {/* If the reveal script has not started after 3s, drop .js so no content can stay hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__madvertReady)document.documentElement.classList.remove('js')},3000)`,
          }}
        />
      </head>
      <body>
        {children}
        <ClientBoot />
        <AnalyticsScripts />
        {FALLBACK_PIXEL ? (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${FALLBACK_PIXEL}');fbq('track','PageView');`}
          </Script>
        ) : null}
        <JsonLd data={[schema.organization(), schema.website()]} />
      </body>
    </html>
  );
}

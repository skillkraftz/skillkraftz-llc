"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const gaId = process.env.NEXT_PUBLIC_GA_ID;

function ensureGtag() {
  if (!gaId) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
}

function trackPageView(path: string) {
  ensureGtag();

  if (!gaId || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("js", new Date());
  window.gtag("config", gaId, {
    page_path: path,
  });
}

function trackOutboundClick(eventName: string, href: string) {
  ensureGtag();

  if (!gaId || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, {
    event_category: "outbound",
    link_url: href,
  });
}

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!gaId) {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest<HTMLAnchorElement>("a[data-analytics-event]");

      if (!link) {
        return;
      }

      trackOutboundClick(
        link.dataset.analyticsEvent ?? "outbound_click",
        link.href,
      );
    };

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, []);

  if (!gaId) {
    return null;
  }

  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      strategy="afterInteractive"
    />
  );
}

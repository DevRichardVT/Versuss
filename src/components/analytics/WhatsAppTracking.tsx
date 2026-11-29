"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/**
 * Sends a "whatsapp_click" event to Vercel Analytics for every WhatsApp link, tagged with the
 * button's place on the page (data-cta), so the dashboard shows which call to action converts.
 * One delegated listener keeps every button a plain server-rendered link.
 */
export default function WhatsAppTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (link) track("whatsapp_click", { local: link.dataset.cta ?? "desconhecido" });
    };
    // Capture phase: the event is queued before the browser opens the new tab.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

"use client";
import { useEffect } from "react";
import { getLeadContext } from "@/lib/lead-context";
import { trackEvent } from "@/lib/analytics";
export function HomeInteractions() {
  useEffect(() => {
    getLeadContext();
    const hero = document.querySelector("section.hero"), audit = document.getElementById("audit");
    // The bar at the bottom of a phone steps aside for the forms and the buy buttons.
    const covered = document.querySelectorAll("#audit, #start, #prices, [data-own-button]"), showing = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) document.body.classList.toggle("show-sticky-cta", !entry.isIntersecting);
        else { showing[entry.isIntersecting ? "add" : "delete"](entry.target); document.body.classList.toggle("audit-in-view", showing.size > 0); }
      }
    }, { rootMargin: "-66px 0px 0px" }); // Under the menu doesn't count as showing.
    if (hero) observer.observe(hero); covered.forEach(section => observer.observe(section));
    function trackClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-track]");
      if (!link) return;
      const { track, location, offer, label, project } = link.dataset;
      if (track) trackEvent(track, { location, label, project, ...(track === "select_tier" ? { tier: offer } : {}) });
      if (offer && audit && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
        event.preventDefault();
        const url = new URL(window.location.href);
        url.searchParams.set("offer", offer); url.hash = "audit";
        window.history.pushState({}, "", url);
        getLeadContext(); window.dispatchEvent(new Event("portfolio-offer"));
        audit.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        document.getElementById("contact-title")?.focus({ preventScroll: true });
      }
    }
    document.addEventListener("click", trackClick);
    return () => { observer.disconnect(); document.removeEventListener("click", trackClick); document.body.classList.remove("show-sticky-cta", "audit-in-view"); };
  }, []);
  return null;
}

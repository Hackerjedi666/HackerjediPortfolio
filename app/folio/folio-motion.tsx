"use client";

import { useEffect, useRef } from "react";

export function FolioMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = marker.current?.closest("main");
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const styles = getComputedStyle(root);
    const duration = parseFloat(styles.getPropertyValue("--arrive-ms"));
    const ease = styles.getPropertyValue("--ease").trim();
    const gap = parseFloat(styles.getPropertyValue("--beat-ms"));

    // Keep all content visible in the initial HTML. Animate a chapter only on
    // its first entry, and let a focused link always remain at full opacity.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.target.matches(".circled-term")) {
          entry.target.setAttribute("data-drawn", "");
          continue;
        }
        if (reduced.matches || entry.target.matches(":focus-within")) continue;
        const parts = entry.target.matches(".field-entry, .solo-reels, .interview-reels")
          ? [...entry.target.children] : [entry.target];
        parts.forEach((part,i) => {
          const animation = part.animate(
            [{transform:"translateY(16px)",opacity:.35},{transform:"translateY(0)",opacity:1}],
            {duration, delay:i*gap, easing:ease, fill:"backwards"}
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      }
    }, {threshold:.12});
    root.querySelectorAll(".circled-term, .field-entry, .profile-record, .solo-reels, .interview-reels, .f-contact h2, .edition-heading, .project-title, .library-volume summary, .repo-browser").forEach(el => observer.observe(el));
    const stop = () => {
      if (!reduced.matches) return;
      animations.forEach(animation=>animation.cancel());
      animations.clear();
    };
    reduced.addEventListener("change",stop);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change",stop);
      animations.forEach(animation=>animation.cancel());
    };
  },[]);
  return <span hidden ref={marker} />;
}

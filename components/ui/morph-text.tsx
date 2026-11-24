"use client";

import { useEffect, useId, useRef } from "react";

/** VengeanceUI threshold morph, sized to the longest phrase in its grid. */
export function MorphText({ words, interval = 3300 }: { words: string[]; interval?: number }) {
  const id = "morph-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <span className="footer-morph" ref={ref} aria-hidden="true">
    <svg width="0" height="0" focusable="false"><defs><filter id={id}>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -9" result="threshold"/>
      <feComposite in="SourceGraphic" in2="threshold" operator="atop"/>
    </filter></defs></svg>
    <span className="morph-stack" style={{filter:"url(#"+id+")"}}>
      {words.map((word,i)=><span key={word} style={{animationDelay:(i*interval-interval/2)+"ms", animationDuration:(words.length*interval)+"ms"}}>{word}</span>)}
    </span>
  </span>;
}

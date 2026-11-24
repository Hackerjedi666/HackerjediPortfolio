"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Preview = { href: string; title: string };

/** One spring-driven VengeanceUI preview shared by all inline resource links. */
export function CursorCard() {
  const [preview, setPreview] = useState<Preview | null>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const springX = useSpring(x, { damping: 32, stiffness: 440 });
  const springY = useSpring(y, { damping: 32, stiffness: 440 });
  const reduced = useReducedMotion();

  useEffect(() => {
    let active: HTMLAnchorElement | null = null;
    let touch = false;
    let timer: ReturnType<typeof setTimeout>;
    const termAt = (target: EventTarget | null) => target instanceof Element
      ? target.closest<HTMLAnchorElement>("a[data-reading]") : null;
    const inCard = (target: EventTarget | null) => target instanceof Element && !!target.closest(".security-preview");
    const close = () => {
      clearTimeout(timer);
      active?.removeAttribute("aria-describedby");
      active = null;
      setPreview(null);
    };
    function place(left: number, top: number, snap: boolean) {
      const width = Math.min(300, innerWidth-24);
      const height = document.querySelector(".security-preview")?.getBoundingClientRect().height || 234;
      const px = Math.max(12, Math.min(left-30, innerWidth-width-12));
      const py = Math.max(12, top+height+24 < innerHeight ? top+14 : top-height-14);
      x.set(px); y.set(py);
      if (snap) { springX.jump(px); springY.jump(py); }
    }
    function show(link: HTMLAnchorElement, left: number, top: number) {
      clearTimeout(timer);
      place(left, top, !active || active !== link);
      if (active === link) return;
      active?.removeAttribute("aria-describedby");
      active = link;
      link.setAttribute("aria-describedby", "reading-preview-title");
      setPreview({ href: link.href, title: link.dataset.reading || "" });
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (inCard(event.target)) { clearTimeout(timer); return; }
      const link = termAt(event.target);
      if (link) show(link, event.clientX, event.clientY);
      else if (active) { clearTimeout(timer); timer = setTimeout(close, 180); }
    };
    const focus = (event: FocusEvent) => {
      const link = termAt(event.target);
      if (link) { const r = link.getBoundingClientRect(); show(link, r.left, r.bottom); }
      else if (!inCard(event.target)) close();
    };
    const down = (event: PointerEvent) => {
      touch = event.pointerType === "touch";
      if (!termAt(event.target) && !inCard(event.target)) close();
    };
    const click = (event: MouseEvent) => {
      const link = termAt(event.target);
      if (touch && event.detail > 0 && link?.matches(".security-term")) {
        event.preventDefault();
        const r = link.getBoundingClientRect(); show(link, r.left, r.bottom);
      }
    };
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("focusin", focus);
    document.addEventListener("pointerdown", down, { passive: true });
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      clearTimeout(timer);
      active?.removeAttribute("aria-describedby");
      document.removeEventListener("pointermove", move); document.removeEventListener("focusin", focus);
      document.removeEventListener("pointerdown", down); document.removeEventListener("click", click);
      document.removeEventListener("keydown", key); window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
    };
  }, [x,y,springX,springY]);

  if (typeof document === "undefined") return null;
  return createPortal(<AnimatePresence>{preview && <motion.aside
    className="security-preview" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
    transition={{duration:reduced ? 0 : .15}} style={{x:reduced ? x : springX, y:reduced ? y : springY}}>
    {preview.href.includes("overwatchlabs.ai/") && <div aria-hidden="true" className="resource-still resource-still-lab" />}
    {preview.href.includes("web3.forensia.ai/") && <div aria-hidden="true" className="resource-still resource-still-forensia" />}
    <span>{new URL(preview.href).hostname.replace(/^www\./,"")}</span>
    <strong id="reading-preview-title">{preview.title}</strong>
    <a href={preview.href}>Open resource ↗</a>
  </motion.aside>}</AnimatePresence>, document.body);
}

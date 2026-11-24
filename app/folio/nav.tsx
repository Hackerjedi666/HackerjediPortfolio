"use client";

import Image from "next/image";
import { useRef } from "react";

const links = [["Practice", "#practice"], ["About", "#about"], ["Work", "#work"], ["Research", "#research"], ["Blogs", "#blogs"], ["Films", "#conversations"], ["GitHub", "#code"], ["Contact", "#contact"]] as const;

export function Navigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  const items = links.map(([label, href]) => <a key={href} href={href}>{label}</a>);
  return <header className="f-nav">
    <a className="f-id" href="#top"><Image className="f-emblem" src="/folio/anime-avatar.webp" alt="" width={38} height={38} unoptimized /> Abhimanyu Gupta</a>
    <nav className="f-links" aria-label="Main">{items}</nav>
    <details className="f-menu" ref={menu} onKeyDown={event => {
      if (event.key === "Escape" && menu.current) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }}>
      <summary>Menu&nbsp; +</summary>
      <nav aria-label="Sections" onClick={() => { if (menu.current) menu.current.open = false; }}>{items}</nav>
    </details>
  </header>;
}

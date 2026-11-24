"use client";

import { useEffect, useRef } from "react";
import type { createRotor } from "./rotor-model";

export function CipherStage() {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = frame.current!;
    const chapter = stage.closest("section")!;
    const canvas = stage.querySelector("canvas")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let model: ReturnType<typeof createRotor> | undefined;
    let near = false;
    let pending = false;
    let closed = false;
    let unavailable = false;
    let raf = 0;
    let width = 0;
    let height = 0;

    const draw = () => {
      raf = 0;
      if (!model || !near || reduced.matches || document.hidden) return;
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      if (w !== width || h !== height) {
        width = w; height = h;
        model.resize(w,h);
      }
      const mobile = matchMedia("(max-width: 48rem), (max-height: 40rem)").matches;
      const rect = (mobile ? stage : chapter).getBoundingClientRect();
      const travel = mobile ? rect.height + innerHeight : Math.max(1,rect.height - innerHeight*.5);
      const start = innerHeight * (mobile ? 1 : .38);
      model.render(Math.min(1,Math.max(0,(start - rect.top) / travel)));
      stage.dataset.ready = "true";
    };
    const queue = () => {
      if (!raf && model && near && !reduced.matches && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const sync = async () => {
      if (reduced.matches) {
        delete stage.dataset.ready;
        model?.dispose();
        model = undefined;
        width = height = 0;
        return;
      }
      if (closed || !near || unavailable || document.hidden) return;
      if (!model && !pending) {
        pending = true;
        try {
          const { createRotor } = await import("./rotor-model");
          if (!closed && !reduced.matches && near) model = createRotor(canvas);
        } catch {
          unavailable = true;
        } finally { pending = false; }
      }
      queue();
    };
    const intersect = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      void sync();
    }, { rootMargin: "140px 0px" });
    const resize = new ResizeObserver(queue);
    const lost = (event: Event) => {
      event.preventDefault();
      delete stage.dataset.ready;
      model?.dispose(); model = undefined; width = height = 0;
    };
    intersect.observe(stage);
    resize.observe(stage);
    window.addEventListener("scroll",queue,{passive:true});
    window.addEventListener("resize",queue);
    document.addEventListener("visibilitychange",sync);
    reduced.addEventListener("change",sync);
    canvas.addEventListener("webglcontextlost",lost);
    canvas.addEventListener("webglcontextrestored",sync);
    return () => {
      closed = true;
      cancelAnimationFrame(raf);
      intersect.disconnect(); resize.disconnect();
      window.removeEventListener("scroll",queue);
      window.removeEventListener("resize",queue);
      reduced.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
      canvas.removeEventListener("webglcontextlost",lost);
      canvas.removeEventListener("webglcontextrestored",sync);
      model?.dispose();
      delete stage.dataset.ready;
    };
  }, []);

  return <div ref={frame} className="cipher-stage" aria-hidden="true">
    <div className="cipher-poster" />
    <canvas />
  </div>;
}

"use client";

import { useEffect, useRef } from "react";
import { drawGrid } from "@/lib/draw-grid";

/** Crossing lines behind the top of a page or the footer. They fade out around text and pictures. */
export function GridLines({ from }: { from: "top" | "bottom" }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current!;
    let stop = () => {};
    let timer = 0;
    const redraw = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        stop();
        stop = drawGrid(element, from);
      }, 60);
    };

    // Phones resize the page's height when the address bar hides. The lines only depend on its width.
    let width = innerWidth;
    const resized = () => {
      if (innerWidth === width) return;
      width = innerWidth;
      redraw();
    };

    redraw();
    const theme = new MutationObserver(redraw);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    addEventListener("resize", resized);
    document.fonts.ready.then(redraw);
    document.fonts.addEventListener("loadingdone", redraw);
    return () => {
      clearTimeout(timer);
      stop();
      theme.disconnect();
      removeEventListener("resize", resized);
      document.fonts.removeEventListener("loadingdone", redraw);
    };
  }, [from]);

  return (
    <canvas
      ref={canvas}
      className={from === "bottom" ? "grid-lines from-bottom" : "grid-lines"}
      aria-hidden="true"
    />
  );
}

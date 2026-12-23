"use client";

import { useEffect, useRef } from "react";
import { journey } from "@/data/profile";

/** The journey. Its line fills with colour as the visitor scrolls. */
export function Timeline() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = root.current!;
    const fill = line.querySelector<HTMLElement>(".timeline-fill")!;
    const events = [...line.querySelectorAll<HTMLElement>(".event")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const top = line.getBoundingClientRect().top;
      const end = events[events.length - 1].offsetTop;
      const marker = innerHeight * 0.6;
      const filled = reduced.matches ? end : Math.max(0, Math.min(end, marker - top));
      line.style.setProperty("--line-end", `${line.offsetHeight - end - 10}px`);
      fill.style.height = `${filled}px`;
      let latest = -1;
      events.forEach((event, i) => {
        const reached = reduced.matches || (top < marker && filled >= event.offsetTop - 4);
        event.classList.toggle("on", reached);
        if (reached) latest = i;
      });
      events.forEach((event, i) => event.classList.toggle("now", i === latest));
    };

    update();
    const resized = new ResizeObserver(update);
    resized.observe(line);
    addEventListener("resize", update);
    addEventListener("scroll", update, { passive: true });
    return () => {
      resized.disconnect();
      removeEventListener("resize", update);
      removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div className="timeline" ref={root}>
      <i className="timeline-fill" />
      {journey.map((event) => (
        <div className="event" key={event.title}>
          <time>{event.when}</time>
          <h4>{event.title}</h4>
          <p className="label">{event.where}</p>
          <p className="muted">{event.text}</p>
        </div>
      ))}
    </div>
  );
}

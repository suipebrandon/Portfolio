"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { ProjectLink, ProjectShot, Tags } from "./project-parts";

const HEADER = 64;
const FIRST_TOP = 92;
const GAP = 24;

/** Where a card rests under the menu. Cards that do not pile up still open just below it. */
const restTop = (card: HTMLElement) => {
  const top = parseFloat(card.style.top);
  return Number.isNaN(top) ? FIRST_TOP : top;
};

/** Project cards that pile up under the menu as the visitor scrolls. */
export function ProjectStack({ projects }: { projects: Project[] }) {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = [...stack.current!.querySelectorAll<HTMLElement>(".stack-card")];

    const highlight = () => {
      let active = 0;
      cards.forEach((card, i) => {
        if (card.getBoundingClientRect().top <= restTop(card) + 41) active = i;
      });
      cards.forEach((card, i) => card.classList.toggle("on", i === active));
    };
    const place = () => {
      // Unlike innerHeight, this stays the same when a phone's address bar hides.
      const screen = document.documentElement.clientHeight;
      const tallest = Math.max(...cards.map((card) => card.offsetHeight));
      // On small screens the cards pile up only when all of them fit below the menu.
      const pile = innerWidth > 900 || FIRST_TOP + tallest <= screen;
      cards.forEach((card, i) => {
        // A card rests higher when it would run off the screen, so its link is always reachable.
        const top = Math.min(FIRST_TOP + i * HEADER, screen - card.offsetHeight);
        card.style.top = pile ? `${top}px` : "auto";
      });
      highlight();
    };

    place();
    const resized = new ResizeObserver(place);
    cards.forEach((card) => resized.observe(card));
    addEventListener("resize", place);
    addEventListener("scroll", highlight, { passive: true });
    return () => {
      resized.disconnect();
      removeEventListener("resize", place);
      removeEventListener("scroll", highlight);
    };
  }, []);

  const open = (index: number) => {
    const cards = [...stack.current!.querySelectorAll<HTMLElement>(".stack-card")];
    let y = stack.current!.getBoundingClientRect().top + scrollY;
    for (let i = 0; i < index; i++) y += cards[i].offsetHeight + GAP;
    scrollTo({
      top: y - restTop(cards[index]),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <div className="stack" ref={stack}>
      {projects.map((project, i) => (
        <article className="stack-card" style={{ top: FIRST_TOP + i * HEADER }} key={project.slug}>
          <button type="button" onClick={() => open(i)}>
            <h4>{project.name}</h4>
            <span className="label">{project.kind}</span>
            <span className="label">Featured</span>
          </button>
          <div className="stack-body">
            <div className="flow">
              <h3>{project.featured!.headline}</h3>
              <p className="muted">{project.featured!.text}</p>
              <p className="label note">{project.featured!.note}</p>
              <Tags items={project.tools} />
              <ProjectLink project={project} />
            </div>
            <ProjectShot project={project} />
          </div>
        </article>
      ))}
    </div>
  );
}

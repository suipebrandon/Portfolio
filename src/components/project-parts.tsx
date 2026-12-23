import Image from "next/image";
import type { Project } from "@/data/projects";
import { TextLink } from "./links";

/** The screenshot. It opens the live project when there is one. */
export function ProjectShot({ project }: { project: Project }) {
  const picture = (
    <Image
      src={`/images/${project.slug}.webp`}
      alt={`${project.name} screenshot`}
      width={1440}
      height={960}
    />
  );
  if (!project.link) return <div className="shot">{picture}</div>;
  return (
    <a
      className="shot"
      href={project.link.href}
      target="_blank"
      rel="noopener"
      aria-label={`${project.name}: ${project.link.label.toLowerCase()} (opens in a new tab)`}
    >
      {picture}
    </a>
  );
}

export function ProjectLink({ project }: { project: Project }) {
  return project.link ? (
    <TextLink href={project.link.href}>{project.link.label}</TextLink>
  ) : (
    <span className="label muted">Live link coming soon</span>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <div className="row tags">
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}

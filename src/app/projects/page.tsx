import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { GridLines } from "@/components/grid-lines";
import { TextLink } from "@/components/links";
import { ProjectLink, ProjectShot, Tags } from "@/components/project-parts";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata(
  "/projects",
  "Projects",
  "Nine projects by Suipe Brandon Vernyuy, from a heart disease prediction app to client websites.",
);

export default function ProjectsPage() {
  // The first project takes a full row. So does the last when it would sit alone.
  const isWide = (i: number) => i === 0 || (projects.length % 2 === 0 && i === projects.length - 1);
  return (
    <>
      <main id="main">
        <section className="page-top section has-lines before-slant">
          <GridLines from="top" />
          <div className="wrap">
            <div className="page-title">
              <h1>Nine projects, from machine learning to client sites</h1>
              <p className="lead muted">
                Open a case study to see the problem, what I built and how it turned out.
              </p>
            </div>
            <div className="grid-2">
              {projects.map((project, i) => (
                <article
                  className={isWide(i) ? "project project-wide" : "project"}
                  key={project.slug}
                >
                  <ProjectShot project={project} />
                  <div className="card-body">
                    <div>
                      <p className="label muted">{project.kind}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <p className="muted">{project.summary}</p>
                    <Tags items={project.tools} />
                    <div className="row project-links">
                      <ProjectLink project={project} />
                      {project.caseStudy && (
                        <TextLink href={project.caseStudy}>Read case study</TextLink>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer slant="right" />
    </>
  );
}

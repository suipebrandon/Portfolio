import { resources, roadmapStages, type Resource } from "@/data/resources";
import { ButtonLink, DownloadLink } from "./links";

export function RoadmapCover() {
  return (
    <div className="cover-roadmap">
      {roadmapStages.map((stage, i) => (
        <i style={{ width: `${88 - i * 8}%` }} key={stage.title}>
          {stage.title}
        </i>
      ))}
    </div>
  );
}

const lesson = `topics = ["loops", "functions", "files"]

for topic in topics:
    learn(topic)
    build_something(topic)`;

function PythonCover() {
  return (
    <div className="cover-python">
      <pre>{lesson}</pre>
    </div>
  );
}

export function ResourceButton({ resource }: { resource: Resource }) {
  return resource.file ? (
    <DownloadLink href={resource.file} className="btn btn-dark">
      {resource.action}
    </DownloadLink>
  ) : (
    <span className="btn btn-dark is-waiting">Coming soon</span>
  );
}

export function ResourceCards() {
  return (
    <div className="grid-2">
      {resources.map((resource) => (
        <article className="resource" key={resource.slug}>
          {resource.cover === "roadmap" ? <RoadmapCover /> : <PythonCover />}
          <div className="card-body">
            <h3>{resource.title}</h3>
            <p className="muted">{resource.summary}</p>
            <p className="label">{resource.format}</p>
            <div className="row">
              <ResourceButton resource={resource} />
              {resource.page && (
                <ButtonLink href={resource.page} look="dark-outline">
                  See what is inside
                </ButtonLink>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

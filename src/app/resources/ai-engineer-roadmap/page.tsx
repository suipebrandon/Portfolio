import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { ResourceButton, RoadmapCover } from "@/components/resource-cards";
import { resources, roadmapStages } from "@/data/resources";
import { pageMetadata } from "@/lib/page-metadata";

const roadmap = resources.find((resource) => resource.slug === "ai-engineer-roadmap")!;

export const metadata: Metadata = pageMetadata(roadmap.page!, roadmap.title, roadmap.summary);

export default function RoadmapPage() {
  return (
    <>
      <main id="main" className="paper">
        <section className="page-top section before-slant">
          <div className="wrap">
            <Link className="link back-link" href="/resources">
              All resources
            </Link>
            <div className="split">
              <div className="framed">
                <RoadmapCover />
              </div>
              <div className="flow flow-wide">
                <h1>{roadmap.title}</h1>
                <p className="lead muted">{roadmap.summary}</p>
                <div>
                  <ResourceButton resource={roadmap} />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section bright slant before-slant">
          <div className="wrap">
            <h2 className="stages-title">The six stages</h2>
            {roadmapStages.map((stage, i) => (
              <div className="stage" key={stage.title}>
                <h3>{i + 1}</h3>
                <h4>{stage.title}</h4>
                <p className="muted">{stage.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer slant="left" />
    </>
  );
}

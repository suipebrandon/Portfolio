import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { ButtonLink } from "@/components/links";
import { ResourceCards } from "@/components/resource-cards";
import { anyResourceReady } from "@/data/resources";
import { whatsappLink } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata(
  "/resources",
  "Free guides and courses",
  "Free, practical material on AI and programming from Brandon Stack. No account, email or payment.",
);

export default function ResourcesPage() {
  return (
    <>
      <main id="main" className="paper">
        <section className="page-top section before-slant">
          <div className="wrap">
            <div className="page-title">
              <h1>Free guides and courses</h1>
              <p className="lead muted">
                Practical material on AI and programming.{" "}
                {anyResourceReady
                  ? "Press download and the file starts, with no account or email."
                  : "The first downloads are on the way, with no account or email needed."}
              </p>
            </div>
            <ResourceCards />
          </div>
        </section>
        <section className="topic-bar slant before-slant">
          <div className="wrap">
            <h2>What should I teach next?</h2>
            <ButtonLink href={whatsappLink("Hello Brandon, I'd like you to teach: ")} look="dark">
              Suggest a topic on WhatsApp
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer slant="left" />
    </>
  );
}

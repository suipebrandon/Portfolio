import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { GridLines } from "@/components/grid-lines";
import { ButtonLink } from "@/components/links";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <main id="main">
        <section className="page-top section has-lines before-slant">
          <GridLines from="top" />
          <div className="wrap">
            <div className="page-title">
              <p className="big-number">404</p>
              <h1>This page isn’t here</h1>
              <p className="lead muted">
                The link may be old or mistyped. These will get you back.
              </p>
              <div className="row">
                <ButtonLink href="/">Go to the home page</ButtonLink>
                <ButtonLink href="/projects" look="secondary">
                  See my projects
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer slant="right" />
    </>
  );
}

import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Drums } from "@/components/drums";
import { Footer } from "@/components/footer";
import { GridLines } from "@/components/grid-lines";
import { BrandIcon } from "@/components/icons";
import { ButtonLink, DownloadLink, SmartLink, SocialLink } from "@/components/links";
import { LogoStrip } from "@/components/logo-strip";
import { ProjectStack } from "@/components/project-stack";
import { ResourceCards } from "@/components/resource-cards";
import { Timeline } from "@/components/timeline";
import { facts, services } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { anyResourceReady } from "@/data/resources";
import { site, social, type SocialName } from "@/data/site";

const heroLinks: SocialName[] = ["GitHub", "LinkedIn", "WhatsApp", "TikTok"];
const contactLinks: SocialName[] = ["WhatsApp", "Email", "LinkedIn", "TikTok"];

function Hero() {
  return (
    <section className="hero has-lines">
      <GridLines from="top" />
      <div className="wrap">
        <div className="hero-copy">
          <h1>Software and AI for real problems.</h1>
          <p className="lead muted">
            I’m {site.person}, a software engineer in Buea, Cameroon and the founder of Stack Forge.
            I build web apps and machine learning tools, and I teach others to do the same.
          </p>
          <div className="row">
            <ButtonLink href="/#projects" icon="arrow">
              See my projects
            </ButtonLink>
            <ButtonLink href="/#resources" look="secondary">
              Get free resources
            </ButtonLink>
            <DownloadLink href={site.cv} className="btn btn-outline">
              My CV
            </DownloadLink>
          </div>
          <ul className="stats">
            <li>
              <b>
                3<i>+</i>
              </b>
              <span>
                years
                <br />
                building
              </span>
            </li>
            <li>
              <b>
                10<i>+</i>
              </b>
              <span>
                projects
                <br />
                built
              </span>
            </li>
          </ul>
          <div className="row social-row">
            {heroLinks.map((name) => (
              <SocialLink name={name} key={name} />
            ))}
          </div>
        </div>
        <div className="portrait">
          <Image
            src="/images/portrait.webp"
            alt="Suipe Brandon Vernyuy in a black Brandon Stack hoodie, arms folded"
            width={1402}
            height={1122}
            preload
          />
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section before-slant" id="projects">
      <div className="wrap">
        <div className="section-head">
          <h2>Projects worth opening</h2>
          <p className="muted">
            An AI app builder, a sneaker product page and a bilingual company website. Click any
            image to open the live site.
          </p>
        </div>
        <ProjectStack projects={featuredProjects} />
        <div className="see-more">
          <ButtonLink href="/projects" look="secondary" icon="arrow">
            See more projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section deep slant slant-left before-slant" id="about">
      <div className="wrap">
        <div className="split">
          <div className="flow flow-wide">
            <h2>Engineer, founder, teacher</h2>
            <p className="lead muted">
              I care most about AI that works where power, data and devices are limited. That shapes
              what I build at Stack Forge and what I teach in our AI Master Classes.
            </p>
            <div>
              {facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <span className="label">{fact.label}</span>
                  <span>
                    {fact.lines.map((line) => (
                      <span className="line" key={line}>
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="code-card">
            <div>brandon.py</div>
            <pre>
              <b>class</b> Brandon(Engineer):{"\n"}
              {"    "}base = <u>&quot;Buea, Cameroon&quot;</u>
              {"\n    "}leads = <u>&quot;Stack Forge&quot;</u>
              {"\n    "}builds = [{"\n        "}
              <u>&quot;web apps&quot;</u>,{"\n        "}
              <u>&quot;machine learning tools&quot;</u>,{"\n        "}
              <u>&quot;AI automation&quot;</u>,{"\n    "}]{"\n\n    "}
              <b>def</b> solve(self, problem):{"\n        "}
              <b>return</b> self.ship(problem)
            </pre>
          </div>
        </div>
        <div className="services">
          {services.map((service) => (
            <div key={service.title}>
              <h3>{service.title}</h3>
              <p className="muted">{service.text}</p>
            </div>
          ))}
        </div>
        <Drums />
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section slant before-slant" id="journey">
      <div className="wrap journey">
        <div className="journey-intro">
          <h2>The journey so far</h2>
          <p className="muted">From a first diploma to running a technology company.</p>
        </div>
        <Timeline />
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section className="section paper slant slant-left before-slant" id="resources">
      <div className="wrap">
        <div className="section-head">
          <h2>Learn with me, for free</h2>
          <p className="lead muted">
            {anyResourceReady
              ? "Download and start. No account, no email, no payment."
              : "Free downloads are on the way. No account, no email, no payment."}
          </p>
        </div>
        <ResourceCards />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section slant before-slant" id="contact">
      <div className="wrap split split-top">
        <div className="flow flow-wide">
          <h2>
            Got an idea?
            <br />
            Let’s build it.
          </h2>
          <p className="lead muted">
            A few lines is enough to start. Pick how you want to hear back.
          </p>
          <div>
            {contactLinks.map((name) => (
              <div className="fact" key={name}>
                <span className="label">
                  <BrandIcon name={name} />
                  {name}
                </span>
                <SmartLink href={social[name].href} className="fact-link">
                  {social[name].label}
                </SmartLink>
              </div>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <LogoStrip />
        <Projects />
        <About />
        <Journey />
        <Resources />
        <Contact />
      </main>
      <Footer slant="left" />
    </>
  );
}

import Link from "next/link";
import { social, type SocialName } from "@/data/site";
import { GridLines } from "./grid-lines";
import { BrandIcon } from "./icons";

const contacts: SocialName[] = ["WhatsApp", "LinkedIn", "GitHub", "TikTok"];

/** `slant` is the side its top edge leans to, opposite to the section above it. */
export function Footer({ slant }: { slant: "left" | "right" }) {
  return (
    <footer className={slant === "left" ? "slant slant-left" : "slant"}>
      <GridLines from="bottom" />
      <div className="wrap">
        <div className="footer-top">
          <h3>Practical software and AI, built in Buea for problems that matter here.</h3>
          <div className="footer-links">
            <div>
              <span className="label">Explore</span>
              <Link href="/projects">Projects</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/#about">About</Link>
            </div>
            <div>
              <span className="label">Get in touch</span>
              {contacts.map((name) => (
                <a key={name} href={social[name].href} target="_blank" rel="noopener">
                  <BrandIcon name={name} />
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="call-me">Call me</p>
        <p className="wordmark">Brandon Stack</p>
        <p className="muted label">Copyright © 2026 Brandon Stack</p>
      </div>
    </footer>
  );
}

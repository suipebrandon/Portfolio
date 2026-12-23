import { social } from "@/data/site";
import { BrandIcon, Icon } from "./icons";
import { SmartLink } from "./links";

// One bar in sixteen steps. An x is a hit.
const beat = {
  "Hi-hat": "x.x.x.x.x.x.x.xx",
  Snare: "....x..x.x..x...",
  Kick: "x.....x.x.x....x",
};
const STEP_SECONDS = 0.17;

export function Drums() {
  return (
    <div className="drums">
      <div className="flow">
        <h2>Behind the drums</h2>
        <p className="lead muted">
          I’m also a gospel drummer. Drumming is my passion, and it is one of the ways I make an
          impact beyond software.
        </p>
        <div className="row">
          <SmartLink href={social.TikTok.href} className="btn btn-secondary">
            <BrandIcon name="TikTok" />
            Follow me on TikTok
            <Icon name="external" />
          </SmartLink>
        </div>
      </div>
      <div className="beat" role="img" aria-label="A drum beat drawn as a grid of steps">
        {Object.entries(beat).map(([drum, steps]) => (
          <div key={drum}>
            <span>{drum}</span>
            {[...steps].map((step, i) => (
              <i
                key={i}
                className={step === "x" ? "hit" : undefined}
                style={{ animationDelay: `${((i - steps.length) * STEP_SECONDS).toFixed(2)}s` }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

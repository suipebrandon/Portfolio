import { social } from "@/data/site";
import { BeatMaker } from "./beat-maker";
import { BrandIcon, Icon } from "./icons";
import { SmartLink } from "./links";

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
      <BeatMaker />
    </div>
  );
}

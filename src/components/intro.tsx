"use client";

import { useEffect, useState } from "react";

/**
 * The logo builds itself when a visit starts: the bars drop onto the anvil, the name
 * slides in, then the screen lifts away. It is all CSS, so it also ends without scripts.
 * The script in layout.tsx hides it for the rest of the visit and for reduced motion.
 */
export function Intro() {
  const [done, setDone] = useState(false);

  // A click, tap or key press skips it.
  useEffect(() => {
    if (done) return;
    const skip = () => setDone(true);
    addEventListener("keydown", skip);
    addEventListener("pointerdown", skip);
    return () => {
      removeEventListener("keydown", skip);
      removeEventListener("pointerdown", skip);
    };
  }, [done]);

  if (done) return null;
  return (
    <div
      className="intro"
      aria-hidden="true"
      onAnimationEnd={(event) => event.animationName === "intro-end" && setDone(true)}
    >
      <div className="intro-edge" />
      <div className="intro-panel" />
      <div className="intro-logo">
        <div className="intro-mark">
          <i className="intro-anvil" />
          <i className="intro-bar" />
          <i className="intro-bar" />
          <i className="intro-bar" />
          <span className="intro-sparks">
            {Array.from({ length: 10 }, (_, i) => (
              <b key={i} />
            ))}
          </span>
        </div>
        <div className="intro-name">
          <span>Brandon</span>
          <span>Stack</span>
        </div>
      </div>
    </div>
  );
}

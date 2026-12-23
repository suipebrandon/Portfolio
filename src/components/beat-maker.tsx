"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createDrumKit, type Drum, type DrumKit } from "@/lib/drum-kit";
import { Icon } from "./icons";

const drums: Drum[] = ["Hi-hat", "Snare", "Kick"];
const STEPS = 16;
const STEP_SECONDS = 0.17;
/** Sounds are booked this far ahead, so a busy page never makes the beat stumble. */
const BOOK_AHEAD = 0.1;
/** How many steps a square keeps glowing after the beat passes it. */
const GLOW_STEPS = 3;

// One bar in sixteen steps. An x is a hit.
const read = (steps: string) => [...steps].map((step) => step === "x");
const originalBeat: Record<Drum, boolean[]> = {
  "Hi-hat": read("x.x.x.x.x.x.x.xx"),
  Snare: read("....x..x.x..x..."),
  Kick: read("x.....x.x.x....x"),
};
const emptyBeat: Record<Drum, boolean[]> = {
  "Hi-hat": Array(STEPS).fill(false),
  Snare: Array(STEPS).fill(false),
  Kick: Array(STEPS).fill(false),
};

/** A looping drum grid. Visitors switch squares on and off to make a beat. It starts muted. */
export function BeatMaker() {
  const [beat, setBeat] = useState(originalBeat);
  const [sound, setSound] = useState(false);
  const [hint, setHint] = useState(false);
  const [focused, setFocused] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const kit = useRef<DrumKit | null>(null);
  const playing = useRef(beat);

  // The loop only runs while the grid is on screen, so the beat stops when it is scrolled away.
  useEffect(() => {
    const squares = [...grid.current!.querySelectorAll("button")];
    const clock = () => kit.current?.now() ?? performance.now() / 1000;
    let frame = 0;
    let step = 0;
    let next = clock();
    let booked: { step: number; at: number }[] = [];

    const glow = (current: number) =>
      squares.forEach((square, i) =>
        square.toggleAttribute("data-glow", (current - i + squares.length) % STEPS < GLOW_STEPS),
      );

    const run = () => {
      const now = clock();
      // After a pause, start again a moment from now so the first hit is on time.
      if (next <= now) next = now + BOOK_AHEAD / 2;
      while (next < now + BOOK_AHEAD) {
        for (const drum of drums) if (playing.current[drum][step]) kit.current?.play(drum, next);
        booked.push({ step, at: next });
        step = (step + 1) % STEPS;
        next += STEP_SECONDS;
      }
      while (booked.length && booked[0].at <= now) glow(booked.shift()!.step);
      frame = requestAnimationFrame(run);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      booked = [];
      if (entry.isIntersecting) frame = requestAnimationFrame(run);
    });
    observer.observe(grid.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [sound]);

  useEffect(() => () => void kit.current?.close(), []);

  const change = (next: Record<Drum, boolean[]>) => {
    playing.current = next;
    setBeat(next);
  };

  const press = (drum: Drum, step: number) => {
    const on = !beat[drum][step];
    change({ ...beat, [drum]: beat[drum].with(step, on) });
    if (on) kit.current?.play(drum);
    setHint(!sound);
  };

  // Browsers only allow sound that starts from a click, so the kit is made here.
  const toggleSound = () => {
    if (sound) {
      void kit.current?.close();
      kit.current = null;
    } else {
      kit.current = createDrumKit();
      void kit.current.wake();
    }
    setSound(!sound);
    setHint(false);
  };

  // Tab reaches the grid once. The arrow keys move around inside it.
  const moveFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    const move = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -STEPS, ArrowDown: STEPS }[event.key];
    if (!move) return;
    event.preventDefault();
    grid.current!.querySelectorAll("button")[focused + move]?.focus();
  };

  return (
    <div className="flow">
      <div
        className="beat"
        ref={grid}
        role="group"
        aria-label="Drum beat. Use the arrow keys to move between squares."
        onKeyDown={moveFocus}
      >
        {drums.map((drum, row) => (
          <div key={drum}>
            <span>{drum}</span>
            {beat[drum].map((on, step) => {
              const index = row * STEPS + step;
              return (
                <button
                  type="button"
                  key={step}
                  aria-pressed={on}
                  aria-label={`${drum}, step ${step + 1}`}
                  tabIndex={index === focused ? 0 : -1}
                  onFocus={() => setFocused(index)}
                  onClick={() => press(drum, step)}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p className="label muted" role="status">
        {hint
          ? "Your beat is changing. Turn the sound on to hear it."
          : "Click the squares and make your own beat."}
      </p>
      <div className="choices beat-controls">
        <button type="button" aria-pressed={sound} onClick={toggleSound}>
          <Icon name={sound ? "sound" : "muted"} />
          {sound ? "Sound on" : "Sound off"}
        </button>
        <button type="button" onClick={() => change(emptyBeat)}>
          Clear
        </button>
        <button type="button" onClick={() => change(originalBeat)}>
          Original beat
        </button>
      </div>
    </div>
  );
}

type Point = [number, number];
type Box = [x: number, y: number, width: number, height: number];
type Light = { x: number; y: number; dx: number; dy: number; trail: Point[] };

const palettes = {
  dark: {
    lines: ["240,90,26", "255,180,84", "141,155,184"],
    crossing: "rgba(255,200,140,.75)",
    trail: "255,190,120",
    flash: "255,205,150",
  },
  light: {
    lines: ["196,68,10", "176,98,14", "88,102,134"],
    crossing: "rgba(170,60,10,.75)",
    trail: "214,72,8",
    flash: "226,84,16",
  },
};

const TRAIL_LENGTH = 110;
const TURN_CHANCE = 0.4;

const pick = <T>(items: T[]) => items[Math.floor(Math.random() * items.length)];

/**
 * Draws crossing gradient lines behind the canvas's parent element, with small lights
 * running along them. Lines fade out around every line of text, button and picture.
 * Returns a function that stops the animation.
 */
export function drawGrid(canvas: HTMLCanvasElement, from: "top" | "bottom"): () => void {
  const section = canvas.parentElement!;
  const rising = from === "bottom";
  const forward = rising ? -1 : 1;

  const bounds = section.getBoundingClientRect();
  const width = bounds.width;
  const height = Math.min(bounds.height, 900);
  const scale = Math.min(devicePixelRatio || 1, 1.5);
  const small = width < 900;
  const spacing = small ? 78 : 120;
  const feather = small ? 22 : 46;
  const padding = small ? 6 : 14;
  const theme = document.documentElement.dataset.theme === "light" ? palettes.light : palettes.dark;
  const lineColour = (i: number) => theme.lines[(i * 7 + (i % 3)) % 3];

  const layer = () => {
    const surface = document.createElement("canvas");
    surface.width = Math.round(width * scale);
    surface.height = Math.round(height * scale);
    const context = surface.getContext("2d")!;
    context.scale(scale, scale);
    return [surface, context] as const;
  };

  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  canvas.style.height = `${height}px`;

  // At the top of a page, one line runs through the middle of the menu and two meet its ends.
  const brand = document.querySelector("nav .nav-brand")!.getBoundingClientRect();
  const firstRow = rising ? spacing * 0.55 : brand.top + brand.height / 2 - 0.5;
  const firstColumn =
    rising || small
      ? (width % spacing) / 2 + (width % spacing < spacing * 0.4 ? spacing / 2 : 0)
      : (width / 2) % spacing;
  const columns: number[] = [];
  const rows: number[] = [];
  for (let x = firstColumn; x < width; x += spacing) columns.push(Math.round(x) + 0.5);
  for (let y = firstRow; y < height; y += spacing) rows.push(Math.round(y) + 0.5);

  // Every line of text, button and picture becomes a soft hole in the grid.
  const originY = rising ? bounds.bottom - height : bounds.top;
  const relative = (rect: DOMRect, pad: number): Box => [
    rect.left - bounds.left - pad,
    rect.top - originY - pad,
    rect.width + pad * 2,
    rect.height + pad * 2,
  ];
  const holes: Box[] = [];
  const addHole = (rect: DOMRect) => {
    const visible = rect.top - originY < height + 80 && rect.bottom - originY > -80;
    if (rect.width > 2 && visible) holes.push(relative(rect, padding));
  };
  const texts = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
  for (let node = texts.nextNode(); node; node = texts.nextNode()) {
    if (!node.textContent?.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    [...range.getClientRects()].forEach(addHole);
  }
  section
    .querySelectorAll("img, .btn, .project")
    .forEach((element) => addHole(element.getBoundingClientRect()));

  // The footer links sit on a completely clear panel.
  const clearPanels = [...section.querySelectorAll(".footer-links")].map((element) =>
    relative(element.getBoundingClientRect(), small ? 10 : 24),
  );
  clearPanels.forEach(([x, y, w, h]) =>
    holes.push([x - feather / 2, y - feather / 2, w + feather, h + feather]),
  );

  // The mask is drawn from shadows cast by off-screen boxes, which gives it soft edges.
  const [mask, maskContext] = layer();
  maskContext.shadowColor = "#000";
  maskContext.shadowBlur = feather * scale;
  maskContext.shadowOffsetX = width * 2 * scale;
  maskContext.fillStyle = "#000";
  for (const [x, y, w, h] of holes) {
    for (let pass = 0; pass < 3; pass++) maskContext.fillRect(x - width * 2, y, w, h);
  }
  maskContext.shadowColor = "transparent";
  maskContext.shadowBlur = 0;
  maskContext.shadowOffsetX = 0;
  const vertical = (context: CanvasRenderingContext2D) =>
    rising
      ? context.createLinearGradient(0, height, 0, 0)
      : context.createLinearGradient(0, 0, 0, height);
  const fade = vertical(maskContext);
  fade.addColorStop(0, "#0000");
  fade.addColorStop(0.6, "#0003");
  fade.addColorStop(1, "#000");
  maskContext.fillStyle = fade;
  maskContext.fillRect(0, 0, width, height);
  maskContext.fillStyle = "#000";
  clearPanels.forEach((panel) => maskContext.fillRect(...panel));

  // The still grid.
  const [base, baseContext] = layer();
  baseContext.lineWidth = 1;
  const stroke = (gradient: CanvasGradient, start: Point, end: Point) => {
    baseContext.strokeStyle = gradient;
    baseContext.beginPath();
    baseContext.moveTo(...start);
    baseContext.lineTo(...end);
    baseContext.stroke();
  };
  columns.forEach((x, i) => {
    const gradient = vertical(baseContext);
    const colour = lineColour(i);
    gradient.addColorStop(0, `rgba(${colour},.75)`);
    gradient.addColorStop(0.5, `rgba(${colour},.42)`);
    gradient.addColorStop(1, `rgba(${colour},.1)`);
    stroke(gradient, [x, 0], [x, height]);
  });
  rows.forEach((y, i) => {
    const gradient = baseContext.createLinearGradient(0, 0, width, 0);
    const start = lineColour(i + 1);
    const end = lineColour(i + 2);
    gradient.addColorStop(0, `rgba(${start},.08)`);
    gradient.addColorStop(0.25, `rgba(${start},.55)`);
    gradient.addColorStop(0.75, `rgba(${end},.55)`);
    gradient.addColorStop(1, `rgba(${end},.08)`);
    stroke(gradient, [0, y], [width, y]);
  });
  baseContext.fillStyle = theme.crossing;
  columns.forEach((x) => rows.forEach((y) => baseContext.fillRect(x - 1.5, y - 1.5, 3, 3)));
  baseContext.globalCompositeOperation = "destination-out";
  baseContext.drawImage(mask, 0, 0, width, height);

  const context = canvas.getContext("2d")!;
  context.scale(scale, scale);
  // The still grid shows at once, so a redraw never blinks.
  context.drawImage(base, 0, 0, width, height);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  // Lights run along the lines, sometimes turn at crossings, and light them up.
  const speed = small ? 90 : 140;
  const spawn = (spread: boolean): Light => {
    if (Math.random() >= 0.6) return { x: -4, y: pick(rows), dx: 1, dy: 0, trail: [] };
    const delay = spread ? Math.random() * height * 0.6 : 0;
    const y = rising ? height + delay + 4 : -delay - 4;
    return { x: pick(columns), y, dx: 0, dy: forward, trail: [] };
  };
  const hasLeft = ({ x, y }: Light) =>
    x > width + 120 ||
    x < -120 ||
    y > (rising ? height * 2 : height + 120) ||
    y < (rising ? -120 : -height);

  let lights = Array.from({ length: small ? 4 : 9 }, () => spawn(true));
  const flashes = new Map<string, { x: number; y: number; strength: number }>();

  const move = (light: Light, distance: number) => {
    const { x: fromX, y: fromY } = light;
    light.x += light.dx * distance;
    light.y += light.dy * distance;
    const crossed = light.dx
      ? columns.find((x) => (x - fromX) * light.dx > 0 && (x - light.x) * light.dx <= 0)
      : rows.find((y) => (y - fromY) * light.dy > 0 && (y - light.y) * light.dy <= 0);
    if (crossed !== undefined) {
      const x = light.dx ? crossed : light.x;
      const y = light.dx ? light.y : crossed;
      flashes.set(`${x},${y}`, { x, y, strength: 1 });
      if (Math.random() < TURN_CHANCE) {
        light.trail.push([x, y]);
        light.x = x;
        light.y = y;
        if (light.dx) {
          light.dx = 0;
          light.dy = Math.random() < 0.75 ? forward : -forward;
        } else {
          light.dy = 0;
          light.dx = Math.random() < 0.5 ? 1 : -1;
        }
      }
    }
    light.trail.push([light.x, light.y]);
    let length = 0;
    let start = light.trail.length - 1;
    for (; start > 0 && length < TRAIL_LENGTH; start--) {
      const [ax, ay] = light.trail[start];
      const [bx, by] = light.trail[start - 1];
      length += Math.abs(ax - bx) + Math.abs(ay - by);
    }
    light.trail.splice(0, start);
  };

  const drawTrail = ({ trail }: Light) => {
    context.lineWidth = 1.6;
    for (let i = 1; i < trail.length; i++) {
      context.strokeStyle = `rgba(${theme.trail},${(i / trail.length) ** 2 * 0.95})`;
      context.beginPath();
      context.moveTo(...trail[i - 1]);
      context.lineTo(...trail[i]);
      context.stroke();
    }
  };

  let frame = 0;
  let last = 0;
  let visible = false;

  const draw = (now: number) => {
    if (!visible) return;
    const elapsed = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    context.globalCompositeOperation = "source-over";
    context.clearRect(0, 0, width, height);
    context.lineCap = "round";

    lights = lights.map((light) => {
      move(light, speed * elapsed);
      drawTrail(light);
      return hasLeft(light) ? spawn(false) : light;
    });

    flashes.forEach((flash, key) => {
      flash.strength -= elapsed * 1.1;
      if (flash.strength <= 0) {
        flashes.delete(key);
        return;
      }
      const { x, y, strength } = flash;
      const glow = context.createRadialGradient(x, y, 0, x, y, 15);
      glow.addColorStop(0, `rgba(${theme.flash},${strength * 0.9})`);
      glow.addColorStop(0.3, `rgba(240,90,26,${strength * 0.5})`);
      glow.addColorStop(1, "rgba(240,90,26,0)");
      context.fillStyle = glow;
      context.fillRect(x - 15, y - 15, 30, 30);
    });

    context.globalCompositeOperation = "destination-out";
    context.drawImage(mask, 0, 0, width, height);
    context.globalCompositeOperation = "destination-over";
    context.drawImage(base, 0, 0, width, height);
    frame = requestAnimationFrame(draw);
  };

  // Nothing is drawn while the canvas is off screen.
  const observer = new IntersectionObserver(([entry]) => {
    const wasVisible = visible;
    visible = entry.isIntersecting;
    if (visible && !wasVisible) {
      last = 0;
      frame = requestAnimationFrame(draw);
    }
  });
  observer.observe(canvas);

  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
  };
}

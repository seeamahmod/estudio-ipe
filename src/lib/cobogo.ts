import { gsap } from "./motion";

/**
 * A cobogó screen: a wall of small round-cornered blocks that turn on their upright axis.
 * The blocks only exist while they move. They are drawn into an empty layer above the photo.
 */
function build(layer: HTMLElement, size: number) {
  const { width, height } = layer.getBoundingClientRect();
  const cols = Math.max(4, Math.round(width / size));
  const rows = Math.max(4, Math.round(height / (width / cols)));
  const wall = document.createElement("div");
  wall.className = "grid size-full";
  wall.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  wall.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
  for (let i = 0; i < cols * rows; i++) {
    const block = document.createElement("i");
    block.className = "rounded-[24%] bg-jungle shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]";
    wall.append(block);
  }
  layer.replaceChildren(wall);
  return { cols, blocks: Array.from(wall.children) as HTMLElement[] };
}

/** Closed at first, then every block turns open, from the lower left to the upper right. */
export function closedScreen(layer: HTMLElement) {
  const { cols, blocks } = build(layer, 63);
  const rows = blocks.length / cols;
  return gsap.to(blocks, {
    paused: true,
    rotateY: 88,
    opacity: 0,
    transformPerspective: 500,
    duration: 0.9,
    ease: "power2.inOut",
    delay: (i) => ((i % cols) + (rows - Math.floor(i / cols))) * 0.06,
    onComplete: () => layer.replaceChildren(),
  });
}

/** Blocks close over the old photo and open on the new one, in a wave from right to left. The new photo is uncovered behind the closed column. */
export function sweepScreen(layer: HTMLElement, incoming: HTMLElement, done: () => void) {
  const { cols, blocks } = build(layer, layer.clientWidth < 768 ? 62 : 92);
  const step = 0.6 / cols;
  const turn = 0.32;
  const shut = step + 0.08;
  const start = (i: number) => (cols - 1 - (i % cols)) * step + (Math.floor(i / cols) % 2) * 0.03;
  gsap.set(blocks, { rotateY: -90, transformPerspective: 700 });
  const wave = gsap.timeline({
    onComplete: () => {
      layer.replaceChildren();
      done();
    },
  });
  blocks.forEach((block, i) => {
    wave.to(block, { rotateY: 0, duration: turn, ease: "power2.out" }, start(i));
    wave.to(block, { rotateY: 90, duration: 0.42, ease: "power2.in" }, start(i) + turn + shut);
  });
  wave.fromTo(incoming, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: step * cols, ease: "none" }, turn + 0.05);
  return wave;
}

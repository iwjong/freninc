import { gsap } from "gsap";

// Geometry for the three "Our purpose" marks. Each is drawn in a 640 x 640 viewBox
// around its centre; content/*.html holds the same shapes in their rest pose.
const C = 320;
const round = (n) => Math.round(n * 100) / 100;
const point = (radius, angle) => `${round(C + radius * Math.cos(angle))} ${round(C + radius * Math.sin(angle))}`;

// Outline of a band, `half` wide on each side, that follows a circle of `radius`
// around the centre from angle `from` to `to` (radians, clockwise on screen).
// With from === to the band is a plain circle; as `to` advances it grows into an arc with round ends.
export function band(radius, from, to, half) {
  const outer = radius + half;
  const inner = radius - half;
  const sweep = to - from;
  const large = sweep > Math.PI ? 1 : 0;
  let d = `M${point(outer, from)}`;
  if (sweep > 1e-4) d += `A${outer} ${outer} 0 ${large} 1 ${point(outer, to)}`;
  d += `A${half} ${half} 0 0 1 ${point(inner, to)}`;
  if (sweep > 1e-4 && inner > 1e-4) d += `A${inner} ${inner} 0 ${large} 0 ${point(inner, from)}`;
  return `${d}A${half} ${half} 0 0 1 ${point(outer, from)}Z`;
}

// People: six circles on the corners of a hexagon.
export const PEOPLE = { count: 6, half: 66, rest: 140, turn: Math.PI / 3 };
export const peopleAngle = (index) => -Math.PI / 2 + index * PEOPLE.turn;
export const hexagon = (radius, rotation) => Array.from({ length: PEOPLE.count }, (_, index) => point(radius, peopleAngle(index) + rotation)).join(" ");

// Exploration: five circles in a row. Each one orbits the centre at its own distance from it;
// the middle one sits on the centre and stays a circle.
export const EXPLORE = { half: 44, offsets: [-176, -88, 0, 88, 176] };
export const exploreBand = (offset, tail, head) => {
  if (offset === 0) return band(0, 0, 0, EXPLORE.half);
  const start = offset < 0 ? Math.PI : 0;
  return band(Math.abs(offset), start + tail, start + head, EXPLORE.half);
};

// The three marks share one 9-second loop. For the first part one shape is white at a time,
// as on the About marks: each fades out while the next fades in. Then all three move together, in outline.
const FILLING = 4.8;
const FADE = .3;
const MOVING = FILLING + FADE + .25;
const LOOP = 9;
const MOVE = "power3.inOut";

function fillInTurn(timeline, fills) {
  const step = FILLING / fills.length;
  fills.forEach((fill, index) => {
    timeline.to(fill, { fillOpacity: 1, duration: FADE, ease: "sine.inOut" }, index * step);
    timeline.to(fill, { fillOpacity: 0, duration: FADE, ease: "sine.inOut" }, (index + 1) * step);
  });
  timeline.add(() => {}, LOOP);
}

// Both layers of a shape (white fill below, line above) share one outline.
const pairs = (svg) => {
  const fills = [...svg.querySelectorAll(".purpose-mark-fills > *")];
  const lines = [...svg.querySelectorAll(".purpose-mark-lines > path")];
  return { fills, shapes: fills.map((fill, index) => [fill, lines[index]]) };
};
const setOutline = (shape, d) => shape.forEach((path) => path.setAttribute("d", d));

const builders = {
  // The circles fill in turn, then stretch along the ring until they link up,
  // and draw back into circles one place further round. The ring keeps its size throughout.
  people(svg, timeline) {
    const { fills, shapes } = pairs(svg);
    const frame = svg.querySelector("polygon");
    const state = { head: 0, tail: 0 };
    let drawn = "";
    timeline.eventCallback("onUpdate", () => {
      const key = `${state.head} ${state.tail}`;
      if (key === drawn) return;
      drawn = key;
      shapes.forEach((shape, index) => {
        const angle = peopleAngle(index);
        setOutline(shape, band(PEOPLE.rest, angle + state.tail, angle + state.head, PEOPLE.half));
      });
      frame.setAttribute("points", hexagon(PEOPLE.rest, state.tail));
    });
    fillInTurn(timeline, fills);
    timeline.to(state, { head: PEOPLE.turn, duration: 1.55, ease: MOVE }, MOVING);
    timeline.to(state, { tail: PEOPLE.turn, duration: 1.55, ease: MOVE }, ">.1");
  },

  // The four bars fill in turn, then the whole frame makes a quarter turn.
  space(svg, timeline) {
    fillInTurn(timeline, [...svg.querySelectorAll(".purpose-mark-fills > *")]);
    timeline.to(svg.querySelector(".purpose-mark-turn"), { rotation: 90, svgOrigin: `${C} ${C}`, duration: 2.2, ease: MOVE }, MOVING + .5);
  },

  // The circles fill in turn, then each sweeps half way round the centre into rings,
  // and its tail follows until the row is back, mirrored.
  exploration(svg, timeline) {
    const { fills, shapes } = pairs(svg);
    const state = { head: 0, tail: 0 };
    let drawn = "";
    timeline.eventCallback("onUpdate", () => {
      const key = `${state.head} ${state.tail}`;
      if (key === drawn) return;
      drawn = key;
      shapes.forEach((shape, index) => setOutline(shape, exploreBand(EXPLORE.offsets[index], state.tail, state.head)));
    });
    fillInTurn(timeline, fills);
    timeline.to(state, { head: Math.PI, duration: 1.55, ease: MOVE }, MOVING);
    timeline.to(state, { tail: Math.PI, duration: 1.55, ease: MOVE }, ">.1");
  },
};

// Starts every mark under `root` and returns a function that stops them.
// A mark only runs while it is on screen; the copies hidden at other breakpoints stay paused.
export function initPurposeMarks(root) {
  const timelines = new Map();
  const context = gsap.context(() => {
    root.querySelectorAll(".purpose-mark").forEach((svg) => {
      const build = builders[svg.dataset.mark];
      if (!build) return;
      const timeline = gsap.timeline({ repeat: -1, paused: true });
      build(svg, timeline);
      timelines.set(svg, timeline);
    });
  }, root);
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) timelines.get(target).paused(!isIntersecting);
  });
  timelines.forEach((_, svg) => observer.observe(svg));
  return () => {
    observer.disconnect();
    context.revert();
  };
}

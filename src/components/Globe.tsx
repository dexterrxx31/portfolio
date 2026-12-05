import { useEffect, useRef } from "react";

type Point = readonly [x: number, y: number, z: number];

const segmentCount = 48;
const nodeCount = 42;
const turn = 2 * Math.PI;

function spherePoint(latitude: number, longitude: number): Point {
  const ring = Math.cos(latitude);
  return [ring * Math.cos(longitude), Math.sin(latitude), ring * Math.sin(longitude)];
}

const grid = [
  ...[-60, -30, 0, 30, 60].map((latitude) =>
    Array.from({ length: segmentCount + 1 }, (_, index) =>
      spherePoint((latitude * Math.PI) / 180, (turn * index) / segmentCount),
    ),
  ),
  ...Array.from({ length: 6 }, (_, longitude) =>
    Array.from({ length: segmentCount + 1 }, (_, index) =>
      spherePoint((turn * index) / segmentCount, (Math.PI * longitude) / 6),
    ),
  ),
];

const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const nodes = Array.from({ length: nodeCount }, (_, index) =>
  spherePoint(Math.asin(1 - (2 * index) / (nodeCount - 1)), goldenAngle * index),
);

const connections = nodes.slice(0, -3).flatMap((start, index) => {
  if (index % 2 !== 0) return [];
  const end = nodes[index + 3];
  const points = Array.from({ length: 13 }, (_, step): Point => {
    const ratio = step / 12;
    const x = start[0] + (end[0] - start[0]) * ratio;
    const y = start[1] + (end[1] - start[1]) * ratio;
    const z = start[2] + (end[2] - start[2]) * ratio;
    const radius = (1 + Math.sin(Math.PI * ratio) * 0.09) / Math.hypot(x, y, z);
    return [x * radius, y * radius, z * radius];
  });
  return [points];
});

function drawGlobe(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  angle: number,
  wire: string,
  accent: string,
) {
  const radius = Math.min(width * 0.44, height * 0.4, 390);
  const sine = Math.sin(angle);
  const cosine = Math.cos(angle);
  const centerX = width / 2;
  const centerY = height / 2;

  const project = ([x, y, z]: Point) => {
    const depth = z * cosine - x * sine;
    const scale = radius / (1.15 - 0.15 * depth);
    return [
      centerX + (x * cosine + z * sine) * scale,
      centerY - (y * 0.97 - depth * 0.24) * scale,
      depth,
    ];
  };

  function stroke(paths: Point[][], color: string, opacity: number) {
    context.beginPath();
    for (const path of paths) {
      const [startX, startY] = project(path[0]);
      context.moveTo(startX, startY);
      for (let index = 1; index < path.length; index++) {
        const [x, y] = project(path[index]);
        context.lineTo(x, y);
      }
    }
    context.globalAlpha = opacity;
    context.strokeStyle = color;
    context.stroke();
  }

  context.clearRect(0, 0, width, height);
  stroke(grid, wire, 0.24);
  stroke(connections, accent, 0.44);
  for (const point of nodes) {
    const [x, y, depth] = project(point);
    context.beginPath();
    context.arc(x, y, 1.5 + (depth + 1) * 0.7, 0, turn);
    context.globalAlpha = 0.4 + (depth + 1) * 0.3;
    context.fillStyle = accent;
    context.fill();
  }
}

export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const root = document.documentElement;
    let width = 0;
    let height = 0;
    let angle = 0;
    let wire = "";
    let accent = "";
    let visible = false;
    let frame = 0;
    let previousTime = 0;

    function readPalette() {
      const styles = getComputedStyle(root);
      wire = styles.getPropertyValue("--color-neon").trim();
      accent = styles.getPropertyValue("--color-violet-neon").trim();
    }

    const render = (time: number) => {
      const elapsedSeconds = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;
      angle = (angle + elapsedSeconds * 0.15) % turn;
      if (width && height) drawGlobe(context, width, height, angle, wire, accent);
      frame = requestAnimationFrame(render);
    };

    function updateAnimation() {
      if (visible && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      }
    }

    readPalette();
    const themeObserver = new MutationObserver(readPalette);
    themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
    const sizeObserver = new ResizeObserver(([entry]) => {
      ({ width, height } = entry.contentRect);
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
    });
    sizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });
    visibilityObserver.observe(canvas);
    document.addEventListener("visibilitychange", updateAnimation);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", updateAnimation);
      visibilityObserver.disconnect();
      sizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}

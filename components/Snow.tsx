"use client";

import { useEffect, useRef } from "react";

const COLOR = "#c7d2fe";
const CELL = 10;
const TICK_MS = 90;
const MAX_FLAKES = 220;
const AREA_PER_FLAKE = 7_000;
/** The backdrop starts above the screen: `--bleed` in globals.css */
const BLEED = 128;

/** Pixels lit in a cell, from far to near */
const SHAPES = [
  [[0, 0]],
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]],
];

const createFlake = (cols: number, rows: number) => {
  const depth = Math.random();
  return {
    x: Math.floor(Math.random() * cols),
    y: Math.random() * rows,
    speed: 0.12 + depth * 0.3,
    alpha: 0.2 + depth * 0.4,
    shape: SHAPES[depth > 0.94 ? 2 : depth > 0.7 ? 1 : 0],
  };
};

/** Snow falling cell by cell. Drawn on a canvas because password managers
 * watch the DOM: nothing here may mutate it while the snow falls. */
export const Snow = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let flakes: ReturnType<typeof createFlake>[] = [];
    let width = 0;
    let cols = 0;
    let rows = 0;
    let timer: number | undefined;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const { x, y, alpha, shape } of flakes) {
        ctx.globalAlpha = alpha;
        for (const [dx, dy] of shape)
          ctx.fillRect(x * CELL + dx * 2, Math.floor(y) * CELL + dy * 2, 2, 2);
      }
    };

    const tick = () => {
      for (const flake of flakes) {
        const row = Math.floor(flake.y);
        flake.y += flake.speed;
        if (flake.y >= rows) {
          flake.y = 0;
          flake.x = Math.floor(Math.random() * cols);
        } else if (Math.floor(flake.y) !== row && Math.random() < 0.12) {
          flake.x = (flake.x + (Math.random() < 0.5 ? 1 : cols - 1)) % cols;
        }
      }
      draw();
    };

    const update = () => {
      window.clearInterval(timer);
      draw();
      if (!document.hidden && !still.matches)
        timer = window.setInterval(tick, TICK_MS);
    };

    const resize = () => {
      /* mobile keyboards and URL bars only change the height: size the canvas
       * for the whole screen once, and leave it alone until the width changes */
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      const height = Math.max(window.innerHeight, window.screen.height) + BLEED;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(ratio, ratio);
      ctx.fillStyle = COLOR;

      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      const count = Math.min(MAX_FLAKES, (width * height) / AREA_PER_FLAKE);
      flakes = Array.from({ length: count }, () => createFlake(cols, rows));
      update();
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", update);
    still.addEventListener("change", update);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", update);
      still.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas ref={ref} className="absolute left-0 top-0" />
  );
};

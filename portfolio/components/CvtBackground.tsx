"use client";

import { useEffect, useRef } from "react";

import {
  createVoronoiMesh,
  drawVoronoiMesh,
  moveVoronoiMesh,
  type MeshAppearance,
  type MeshInfluence,
  type VoronoiMesh,
} from "@/lib/voronoi";

interface CvtBackgroundProps extends MeshAppearance {
  numSites: number;
}

interface PointerSample {
  x: number;
  y: number;
  time: number;
}

interface TapStart extends PointerSample {
  pointerId: number;
}

const HOVER_TIMEOUT = 90;
const RIPPLE_DURATION = 450;
const RESIZE_DELAY = 120;
const TAP_DISTANCE = 10;
const TAP_DURATION = 350;
const FOREGROUND_SELECTOR =
  "a, button, input, select, textarea, label, summary, [role='button'], [role='link'], [contenteditable], article, nav, h1, h2, h3, h4, h5, h6, p, li, img, video, [data-voronoi-ignore]";

function isOpenSpace(x: number, y: number) {
  const element = document.elementFromPoint(x, y);

  return element !== null && !element.closest(FOREGROUND_SELECTOR);
}

export default function CvtBackground({
  numSites,
  palette,
  strokeColor,
}: CvtBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appearance = useRef<MeshAppearance>({ palette, strokeColor });
  const repaint = useRef<(() => void) | null>(null);

  useEffect(() => {
    appearance.current = { palette, strokeColor };
    repaint.current?.();
  }, [palette, strokeColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const seed = Math.floor(Math.random() * 0x100000000);
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const listeners = new AbortController();
    const passive = { capture: true, passive: true, signal: listeners.signal };
    let mesh: VoronoiMesh | null = null;
    let pixelRatio = 0;
    let hover: PointerSample | null = null;
    let ripple: PointerSample | null = null;
    let tap: TapStart | null = null;
    let frame: number | undefined;
    let lastFrame: number | undefined;
    let resizeTimer: number | undefined;
    let entrance: Animation | undefined;
    let isDeformed = false;

    const paint = () => {
      if (mesh) drawVoronoiMesh(context, mesh, appearance.current);
    };

    const resetMotion = () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);

      frame = undefined;
      lastFrame = undefined;
      hover = null;
      ripple = null;
      tap = null;

      if (mesh && isDeformed) {
        mesh.points.set(mesh.restingPoints);
        mesh.diagram.update();
        isDeformed = false;
        paint();
      }
    };

    const resize = () => {
      resizeTimer = undefined;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const firstPaint = mesh === null;

      if (!width || !height) return;

      if (mesh?.width !== width || mesh.height !== height) {
        mesh = createVoronoiMesh(numSites, width, height, seed);
      }

      pixelRatio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(
        canvas.width / width,
        0,
        0,
        canvas.height / height,
        0,
        0,
      );
      paint();

      if (firstPaint && !motionPreference.matches) {
        entrance = canvas.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 450,
          easing: "ease-out",
        });
      }
    };

    const queueResize = () => {
      if (resizeTimer !== undefined) window.clearTimeout(resizeTimer);

      if (
        mesh?.width === canvas.clientWidth &&
        mesh.height === canvas.clientHeight &&
        pixelRatio === Math.min(window.devicePixelRatio, 2)
      ) {
        resizeTimer = undefined;

        return;
      }

      resetMotion();
      resizeTimer = window.setTimeout(resize, RESIZE_DELAY);
    };

    const canAnimate = () =>
      mesh !== null &&
      resizeTimer === undefined &&
      !motionPreference.matches &&
      !document.hidden;

    const drawFrame = (time: number) => {
      frame = undefined;

      if (!mesh || !canAnimate()) return;

      if (hover && time - hover.time >= HOVER_TIMEOUT) hover = null;
      if (ripple && time - ripple.time >= RIPPLE_DURATION) ripple = null;

      const elapsed =
        lastFrame === undefined ? 1000 / 60 : Math.min(32, time - lastFrame);
      let influence: MeshInfluence | null = null;

      if (ripple) {
        const progress = Math.max(0, (time - ripple.time) / RIPPLE_DURATION);

        influence = {
          x: ripple.x,
          y: ripple.y,
          ringRadius: progress * mesh.radius * 1.6,
          reach: mesh.radius * 0.5,
          strength: Math.sin(Math.PI * progress),
        };
      } else if (hover) {
        influence = {
          x: hover.x,
          y: hover.y,
          ringRadius: 0,
          reach: mesh.radius,
          strength: 1,
        };
      }

      isDeformed = moveVoronoiMesh(mesh, influence, elapsed);
      paint();
      lastFrame = hover || ripple || isDeformed ? time : undefined;

      if (lastFrame !== undefined)
        frame = window.requestAnimationFrame(drawFrame);
    };

    const startFrame = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(drawFrame);
    };

    const pointerMove = (event: PointerEvent) => {
      const { clientX: x, clientY: y, pointerType } = event;

      if (pointerType === "touch") {
        if (tap && Math.hypot(x - tap.x, y - tap.y) > TAP_DISTANCE) tap = null;

        return;
      }

      if (!canAnimate() || event.buttons !== 0) {
        hover = null;

        return;
      }

      ripple = null;
      hover = { x, y, time: performance.now() };
      startFrame();
    };

    const pointerDown = (event: PointerEvent) => {
      hover = null;

      if (event.pointerType !== "touch") return;

      const { clientX: x, clientY: y, pointerId } = event;

      tap =
        event.isPrimary && canAnimate() && isOpenSpace(x, y)
          ? { x, y, time: performance.now(), pointerId }
          : null;
    };

    const pointerUp = (event: PointerEvent) => {
      if (tap?.pointerId !== event.pointerId) return;

      const { clientX: x, clientY: y } = event;
      const time = performance.now();
      const start = tap;

      tap = null;

      if (
        canAnimate() &&
        time - start.time <= TAP_DURATION &&
        Math.hypot(x - start.x, y - start.y) <= TAP_DISTANCE &&
        isOpenSpace(x, y) &&
        document.getSelection()?.isCollapsed !== false
      ) {
        ripple = { x, y, time };
        startFrame();
      }
    };

    const cancelTap = () => {
      tap = null;
    };

    const updateMotionPreference = () => {
      entrance?.cancel();
      resetMotion();
    };

    repaint.current = paint;
    resize();

    const observer = new ResizeObserver(queueResize);

    observer.observe(canvas);
    window.addEventListener("resize", queueResize, passive);
    window.addEventListener("pointermove", pointerMove, passive);
    window.addEventListener("pointerdown", pointerDown, passive);
    window.addEventListener("pointerup", pointerUp, passive);
    window.addEventListener("pointercancel", cancelTap, passive);
    window.addEventListener(
      "pointerout",
      (event) => {
        if (event.relatedTarget === null) hover = null;
      },
      passive,
    );
    window.addEventListener("scroll", cancelTap, passive);
    window.addEventListener("blur", resetMotion, passive);
    document.addEventListener("visibilitychange", resetMotion, passive);
    motionPreference.addEventListener(
      "change",
      updateMotionPreference,
      passive,
    );

    return () => {
      listeners.abort();
      observer.disconnect();
      repaint.current = null;
      entrance?.cancel();

      if (frame !== undefined) window.cancelAnimationFrame(frame);
      if (resizeTimer !== undefined) window.clearTimeout(resizeTimer);
    };
  }, [numSites]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full"
    />
  );
}

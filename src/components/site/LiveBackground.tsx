import { useEffect, useRef } from "react";

// Living background: a field of small dashes that drifts on its own and bends
// into a glowing ring around the pointer. Purely decorative, drawn on one
// fixed canvas behind the dark parts of every page.

type Particle = { hx: number; hy: number; x: number; y: number; seed: number };

const SPACING = 34;
const IDLE_MS = 3500;

function buildParticles(width: number, height: number): Particle[] {
  const particles: Particle[] = [];
  for (let gy = SPACING / 2; gy < height + SPACING; gy += SPACING) {
    for (let gx = SPACING / 2; gx < width + SPACING; gx += SPACING) {
      const hx = gx + (Math.random() - 0.5) * SPACING * 0.9;
      const hy = gy + (Math.random() - 0.5) * SPACING * 0.9;
      particles.push({ hx, hy, x: hx, y: hy, seed: Math.random() * Math.PI * 2 });
    }
  }
  return particles;
}

export function LiveBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const hot = styles.getPropertyValue("--rouge-clair").trim();
    const cool = styles.getPropertyValue("--texte-sur-fonce").trim();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let lastMove = -IDLE_MS;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = buildParticles(width, height);
      pointer.x = width * 0.7;
      pointer.y = height * 0.4;
    };

    const draw = (now: number) => {
      const t = now / 1000;
      // With no recent mouse movement (or on touch screens) the ring wanders by itself.
      if (now - lastMove > IDLE_MS) {
        pointer.tx = width * (0.5 + 0.34 * Math.sin(t * 0.23));
        pointer.ty = height * (0.45 + 0.3 * Math.sin(t * 0.31 + 1));
      }
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const ring = Math.min(190, Math.max(110, width * 0.14)) + 14 * Math.sin(t * 1.4);
      const reach = ring * 1.7;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      for (const p of particles) {
        const flow = Math.sin(p.hx * 0.004 + t * 0.3) + Math.cos(p.hy * 0.005 - t * 0.24) + p.seed * 0.15;
        let fx = Math.cos(flow * 1.6);
        let fy = Math.sin(flow * 1.6);
        let tx = p.hx + fx * 9;
        let ty = p.hy + fy * 9;

        const dx = p.hx - pointer.x;
        const dy = p.hy - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        let heat = 0;
        if (dist < reach) {
          const push = (1 - dist / reach) ** 2 * ring * 0.55;
          tx += (dx / dist) * push;
          ty += (dy / dist) * push;
          const band = (dist - ring * 0.75) / (ring * 0.5);
          heat = Math.exp(-band * band);
          // Near the ring the dashes turn to follow its curve.
          fx += (-dy / dist - fx) * heat;
          fy += (dx / dist - fy) * heat;
        }

        p.x += (tx - p.x) * 0.09;
        p.y += (ty - p.y) * 0.09;

        const norm = Math.hypot(fx, fy) || 1;
        const half = (2 + heat * 5) / norm;
        const twinkle = 0.8 + 0.2 * Math.sin(t * 1.8 + p.seed);
        ctx.globalAlpha = (0.16 + heat * 0.6) * twinkle;
        ctx.strokeStyle = heat > 0.3 ? hot : cool;
        ctx.lineWidth = 1.3 + heat * 1.1;
        ctx.beginPath();
        ctx.moveTo(p.x - fx * half, p.y - fy * half);
        ctx.lineTo(p.x + fx * half, p.y + fy * half);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced) {
        // One still frame: settle the dashes first so the ring is formed.
        for (let i = 0; i < 40; i += 1) draw(0);
      } else if (!document.hidden) {
        frame = requestAnimationFrame(loop);
      }
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
      lastMove = performance.now();
    };
    const onResize = () => {
      resize();
      start();
    };

    resize();
    start();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}

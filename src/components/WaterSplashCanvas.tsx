import { useEffect, useRef, type RefObject } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
  lineWidth: number;
  tint: 'white' | 'cyan';
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
}

interface WaterSplashCanvasProps {
  containerRef: RefObject<HTMLElement | null>;
}

const MAX_RIPPLES = 36;
const MAX_DROPLETS = 56;

export default function WaterSplashCanvas({ containerRef }: WaterSplashCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const ripples: Ripple[] = [];
    const droplets: Droplet[] = [];
    let rafId: number | null = null;
    let lastSpawnX = -9999;
    let lastSpawnY = -9999;
    let lastX = -9999;
    let lastY = -9999;

    const spawnRipple = (x: number, y: number, strong = false) => {
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }
      ripples.push({
        x,
        y,
        radius: strong ? 7 : 5,
        maxRadius: strong ? 88 + Math.random() * 24 : 52 + Math.random() * 22,
        alpha: strong ? 0.42 : 0.3,
        speed: strong ? 1.85 : 1.35,
        lineWidth: strong ? 1.8 : 1.3,
        tint: 'white',
      });

      if (ripples.length < MAX_RIPPLES) {
        ripples.push({
          x,
          y,
          radius: strong ? 2 : 1,
          maxRadius: strong ? 56 + Math.random() * 14 : 34 + Math.random() * 12,
          alpha: strong ? 0.3 : 0.22,
          speed: strong ? 1.25 : 0.95,
          lineWidth: 1,
          tint: 'cyan',
        });
      }
    };

    const spawnDroplets = (
      x: number,
      y: number,
      moveX: number,
      moveY: number,
      count: number,
      intensity: number
    ) => {
      for (let i = 0; i < count; i++) {
        if (droplets.length >= MAX_DROPLETS) {
          droplets.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.65 + Math.random() * 1.65) * intensity;
        droplets.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed + moveX * 0.14,
          vy: Math.sin(angle) * speed + moveY * 0.14 - 0.25,
          radius: 1 + Math.random() * 1.4,
          alpha: 0.42 + Math.random() * 0.28,
          decay: 0.018 + Math.random() * 0.012,
        });
      }
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const progress = r.radius / r.maxRadius;
        const easeFactor = Math.max(0.25, 1 - progress * 0.72);
        r.radius += r.speed * easeFactor;
        const fade = Math.max(0, (1 - progress) * r.alpha);

        if (progress >= 1 || fade <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          r.tint === 'white'
            ? `rgba(255, 255, 255, ${fade.toFixed(3)})`
            : `rgba(186, 230, 253, ${fade.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.45, r.lineWidth * (1 - progress * 0.55));
        ctx.stroke();
      }

      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.94;
        d.vy = d.vy * 0.94 + 0.06;
        d.alpha -= d.decay;

        if (d.alpha <= 0.02) {
          droplets.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 249, 255, ${d.alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (ripples.length > 0 || droplets.length > 0) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    };

    const ensureAnimating = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const dx = lastX < -9000 ? 0 : x - lastX;
      const dy = lastY < -9000 ? 0 : y - lastY;
      const moveSpeed = Math.hypot(dx, dy);
      lastX = x;
      lastY = y;

      const distSinceSpawn = Math.hypot(x - lastSpawnX, y - lastSpawnY);
      if (distSinceSpawn >= 26) {
        lastSpawnX = x;
        lastSpawnY = y;
        spawnRipple(x, y, false);

        if (moveSpeed > 5) {
          const dropCount = moveSpeed > 18 ? 4 : 2;
          spawnDroplets(x, y, dx, dy, dropCount, Math.min(1.4, 0.8 + moveSpeed * 0.02));
        }

        ensureAnimating();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      spawnRipple(x, y, true);
      spawnDroplets(x, y, 0, 0, 6, 1.25);
      ensureAnimating();
    };

    const onPointerLeave = () => {
      lastX = -9999;
      lastY = -9999;
      lastSpawnX = -9999;
      lastSpawnY = -9999;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerleave', onPointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-[2] w-full h-full pointer-events-none select-none"
    />
  );
}

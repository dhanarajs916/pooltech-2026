import {
  useEffect,
  useRef,
  type ReactNode,
  type HTMLAttributes,
} from 'react';

interface WaterRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
  lineWidth: number;
  kind: 'crest' | 'refract';
}

interface PoolWaterRippleProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

const MAX_RINGS = 16;

export default function PoolWaterRipple({
  children,
  className = '',
  ...rest
}: PoolWaterRippleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const supportsHover = window.matchMedia('(hover: hover)').matches;
    if (prefersReducedMotion || isCoarsePointer || !supportsHover) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let needsResize = true;

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      needsResize = false;
      return true;
    };

    const resizeObserver = new ResizeObserver(() => {
      needsResize = true;
    });
    resizeObserver.observe(container);

    const rings: WaterRing[] = [];
    let rafId: number | null = null;
    let lastSpawnX = -9999;
    let lastSpawnY = -9999;
    let hoverX = 0;
    let hoverY = 0;
    let isHovering = false;
    let sheenAlpha = 0;

    const spawnRingPair = (x: number, y: number, entry = false) => {
      if (rings.length >= MAX_RINGS) {
        rings.splice(0, 2);
      }

      rings.push({
        x,
        y,
        radius: entry ? 6 : 4,
        maxRadius: entry ? 64 + Math.random() * 14 : 46 + Math.random() * 14,
        alpha: entry ? 0.3 : 0.22,
        speed: entry ? 1.45 : 1.15,
        lineWidth: entry ? 1.35 : 1.1,
        kind: 'crest',
      });

      rings.push({
        x,
        y,
        radius: entry ? 2 : 1,
        maxRadius: entry ? 44 + Math.random() * 10 : 32 + Math.random() * 10,
        alpha: entry ? 0.24 : 0.18,
        speed: entry ? 1.02 : 0.84,
        lineWidth: 0.95,
        kind: 'refract',
      });
    };

    const renderFrame = () => {
      if (needsResize) {
        syncCanvasSize();
      }
      if (!width || !height) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Soft cursor water caustic sheen
      const targetSheen = isHovering ? 1 : 0;
      sheenAlpha += (targetSheen - sheenAlpha) * 0.16;
      if (Math.abs(targetSheen - sheenAlpha) < 0.01) {
        sheenAlpha = targetSheen;
      }

      if (sheenAlpha > 0.01) {
        const sheenRadius = Math.max(76, Math.min(width, height) * 0.42);
        const grad = ctx.createRadialGradient(
          hoverX,
          hoverY,
          0,
          hoverX,
          hoverY,
          sheenRadius
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${(0.09 * sheenAlpha).toFixed(3)})`);
        grad.addColorStop(0.48, `rgba(186, 230, 253, ${(0.05 * sheenAlpha).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(hoverX, hoverY, sheenRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Concentric water ripple crests
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        const progress = ring.radius / ring.maxRadius;
        const ease = Math.max(0.24, 1 - progress * 0.72);
        ring.radius += ring.speed * ease;

        const fade = Math.max(0, Math.pow(1 - progress, 1.45) * ring.alpha);
        if (progress >= 1 || fade <= 0.008) {
          rings.splice(i, 1);
          continue;
        }

        // Subtle inner caustic fill on primary wave crest
        if (ring.kind === 'crest' && progress < 0.78) {
          const haloAlpha = fade * 0.18;
          const halo = ctx.createRadialGradient(
            ring.x,
            ring.y,
            Math.max(0, ring.radius * 0.55),
            ring.x,
            ring.y,
            ring.radius
          );
          halo.addColorStop(0, 'rgba(224, 242, 254, 0)');
          halo.addColorStop(1, `rgba(255, 255, 255, ${haloAlpha.toFixed(3)})`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          ring.kind === 'crest'
            ? `rgba(255, 255, 255, ${fade.toFixed(3)})`
            : `rgba(186, 230, 253, ${fade.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.4, ring.lineWidth * (1 - progress * 0.55));
        ctx.stroke();
      }

      if (rings.length > 0 || Math.abs(targetSheen - sheenAlpha) > 0.005) {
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

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (needsResize) {
        syncCanvasSize();
      }
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      hoverX = x;
      hoverY = y;
      isHovering = true;
      lastSpawnX = x;
      lastSpawnY = y;
      spawnRingPair(x, y, true);
      ensureAnimating();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      hoverX = x;
      hoverY = y;
      isHovering = true;

      const dist = Math.hypot(x - lastSpawnX, y - lastSpawnY);
      if (dist >= 28) {
        lastSpawnX = x;
        lastSpawnY = y;
        spawnRingPair(x, y, false);
        ensureAnimating();
      } else {
        ensureAnimating();
      }
    };

    const onPointerLeave = () => {
      isHovering = false;
      lastSpawnX = -9999;
      lastSpawnY = -9999;
      ensureAnimating();
    };

    container.addEventListener('pointerenter', onPointerEnter, { passive: true });
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    container.addEventListener('pointercancel', onPointerLeave, { passive: true });

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointercancel', onPointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`} {...rest}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] w-full h-full select-none"
      />
    </div>
  );
}

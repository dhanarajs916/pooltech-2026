import { useRef, useCallback, type ReactNode, type PointerEvent } from 'react';

interface AquaTiltCardProps {
  children: ReactNode;
  className?: string;
  shimmerClassName?: string;
  maxTilt?: number;
  liftPx?: number;
  shimmerIntensity?: 'subtle' | 'medium';
  surfaceOverlay?: boolean;
}

export default function AquaTiltCard({
  children,
  className = '',
  shimmerClassName = 'rounded-[15px]',
  maxTilt = 3.2,
  liftPx = 2,
  shimmerIntensity = 'subtle',
  surfaceOverlay = true,
}: AquaTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const canAnimatePointer = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return false;
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fineHover = window.matchMedia('(hover: hover)').matches;
    return !reducedMotion && fineHover;
  }, []);

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el || !canAnimatePointer(e)) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const px = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
        const py = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);

        const rx = ((0.5 - py) * 2 * maxTilt).toFixed(2);
        const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2);

        el.style.setProperty('--aqua-rx', `${rx}deg`);
        el.style.setProperty('--aqua-ry', `${ry}deg`);
        el.style.setProperty('--aqua-lift', `-${liftPx}px`);
        el.style.setProperty('--aqua-x', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--aqua-y', `${(py * 100).toFixed(1)}%`);
        el.style.setProperty('--aqua-active', '1');
      });
    },
    [canAnimatePointer, liftPx, maxTilt]
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--aqua-rx', '0deg');
    el.style.setProperty('--aqua-ry', '0deg');
    el.style.setProperty('--aqua-lift', '0px');
    el.style.setProperty('--aqua-active', '0');
  }, []);

  const surfaceGlow =
    shimmerIntensity === 'medium'
      ? 'radial-gradient(260px circle at var(--aqua-x, 50%) var(--aqua-y, 50%), rgba(56, 169, 240, 0.22), rgba(19, 160, 220, 0.08) 46%, transparent 76%)'
      : 'radial-gradient(230px circle at var(--aqua-x, 50%) var(--aqua-y, 50%), rgba(56, 169, 240, 0.14), rgba(19, 160, 220, 0.05) 46%, transparent 76%)';

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`aqua-tilt-card group/aqua relative ${className}`}
    >
      {/* Subtle cursor-tracking aqua border rim sheen */}
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(220px circle at var(--aqua-x, 50%) var(--aqua-y, 50%), rgba(0, 125, 242, 0.5), rgba(56, 169, 240, 0.16) 50%, transparent 78%)',
          opacity: 'var(--aqua-active, 0)',
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
      />

      {children}

      {/* Soft cursor-following aqua caustic shimmer over card surface */}
      {surfaceOverlay && (
        <div
          aria-hidden="true"
          style={{
            background: surfaceGlow,
            opacity: 'var(--aqua-active, 0)',
          }}
          className={`pointer-events-none absolute inset-[1.2px] z-20 transition-opacity duration-200 ${shimmerClassName}`}
        />
      )}
    </div>
  );
}

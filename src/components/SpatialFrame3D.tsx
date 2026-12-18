import { ReactNode, useRef, useState } from 'react';

interface SpatialFrame3DProps {
  children: ReactNode;
  className?: string;
  reducedMotion?: boolean;
  maxTilt?: number;
  glowTint?: 'crimson' | 'silver';
}

export function SpatialFrame3D({
  children,
  className = '',
  reducedMotion = false,
  maxTilt = 5,
  glowTint = 'crimson',
}: SpatialFrame3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = -(py - 0.5) * 2 * maxTilt;

    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const glowColor =
    glowTint === 'crimson'
      ? 'rgba(197, 44, 59, 0.16)'
      : 'rgba(232, 232, 232, 0.10)';

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: '1200px' }}
      className={className}
    >
      <div
        style={{
          transform: reducedMotion
            ? 'none'
            : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative h-full w-full"
      >
        {children}

        {/* Subtle interactive specular sheen inside frame */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, ${glowColor}, transparent 70%)`,
              transition: 'opacity 250ms ease',
            }}
            className="pointer-events-none absolute inset-0 z-20 rounded-sm"
          />
        )}
      </div>
    </div>
  );
}

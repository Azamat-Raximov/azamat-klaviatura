export function BrandMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      className={`custom-primary-gradient inline-flex shrink-0 items-center justify-center rounded-[12px] border border-primary/80 text-white shadow-xs ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
        <rect
          x="4.5"
          y="8.5"
          width="27"
          height="19"
          rx="5.5"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <text
          x="18"
          y="22"
          textAnchor="middle"
          fill="currentColor"
          fontSize="13.5"
          fontWeight="700"
          fontFamily="Urbanist, Manrope, sans-serif"
        >
          ş
        </text>
      </svg>
    </span>
  );
}

export function WinLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 88" className={className} fill="currentColor" aria-hidden>
      <path d="M0 12.4 35.7 7.6v34.5H0zM40.1 6.9 87.3 0v41.8H40.1zM0 45.7h35.7v34.6L0 75.4zM40.1 46.2h47.2V88l-47.2-6.7z" />
    </svg>
  );
}

export function TelegramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4" />
    </svg>
  );
}

export function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
    </svg>
  );
}

/**
 * Subtle 3D-tilted dotted wireframe globe matching scoreup.uz's globe.png / globe-2.png
 */
export function DottedGlobe({ className = "" }: { className?: string }) {
  const dots: { cx: number; cy: number; r: number; o: number }[] = [];
  const cx = 420;
  const cy = 400;
  const radius = 360;
  const tilt = (24 * Math.PI) / 180;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  for (let lat = -60; lat <= 75; lat += 6) {
    const phi = (lat * Math.PI) / 180;
    const ringR = Math.cos(phi) * radius;
    const y0 = Math.sin(phi) * radius;
    const steps = Math.max(12, Math.round((ringR * 2 * Math.PI) / 15));
    for (let i = 0; i < steps; i++) {
      const theta = (i / steps) * Math.PI * 2;
      const x0 = Math.cos(theta) * ringR;
      const z0 = Math.sin(theta) * ringR;

      // Tilt around X axis so latitude rings curve naturally like a globe
      const y1 = y0 * cosT - z0 * sinT;
      const z1 = y0 * sinT + z0 * cosT;
      if (z1 < -20) continue;

      const x = cx + x0;
      const y = cy - y1;
      if (y > 495 || y < 5) continue;

      const depth = Math.max(0, (z1 + 20) / (radius + 20));
      dots.push({
        cx: Math.round(x * 10) / 10,
        cy: Math.round(y * 10) / 10,
        r: Math.round((1.05 + depth * 1.35) * 10) / 10,
        o: Math.round((0.04 + depth * 0.17) * 100) / 100,
      });
    }
  }

  return (
    <svg
      viewBox="0 0 840 500"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden
    >
      <g fill="#94a3b8">
        {dots.map((d, idx) => (
          <circle key={idx} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.o} />
        ))}
      </g>
    </svg>
  );
}

/**
 * Subtle geometric wireframe torus/spiral watermark clipped bottom-right inside cards (scoreup.uz signature motif)
 */
export function SpiralWatermark({ className = "" }: { className?: string }) {
  const rings = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 260 260"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden
    >
      <g stroke="#cbd5e1" strokeOpacity="0.34" strokeWidth="1">
        {rings.map((i) => {
          const angle = (i * 180) / rings.length;
          return (
            <ellipse
              key={i}
              cx="165"
              cy="155"
              rx="105"
              ry="44"
              transform={`rotate(${angle} 165 155)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

/**
 * Subtle fading perspective grid band at top/bottom of #f7f8fa sections (matching scoreup.uz's kvadrat.png)
 */
export function PerspectiveGrid({ position }: { position: "top" | "bottom" }) {
  const isTop = position === "top";
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 h-28 overflow-hidden select-none ${
        isTop ? "top-0 rotate-180" : "bottom-0"
      }`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={`gridFade-${position}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0" />
            <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        {[24, 48, 72, 96, 118].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="1440"
            y2={y}
            stroke={`url(#gridFade-${position})`}
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 25 }, (_, i) => {
          const topX = 120 + i * 50;
          const bottomX = -180 + i * 75;
          return (
            <line
              key={i}
              x1={topX}
              y1="0"
              x2={bottomX}
              y2="120"
              stroke={`url(#gridFade-${position})`}
              strokeWidth="1"
            />
          );
        })}
      </svg>
    </div>
  );
}

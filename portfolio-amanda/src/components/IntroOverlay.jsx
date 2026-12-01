import { useEffect, useRef, useState } from 'react';

// Renders a detailed, full-bodied bunny silhouette onto an offscreen canvas (84x84)
function createBunnyPixelMap(gridSize = 84) {
  const off = document.createElement('canvas');
  off.width = gridSize;
  off.height = gridSize;
  const octx = off.getContext('2d');
  if (!octx) return [];

  const s = gridSize / 120;
  octx.scale(s, s);
  octx.clearRect(0, 0, 120, 120);

  // Back ear
  octx.fillStyle = '#FFFFFF';
  octx.beginPath();
  octx.ellipse(53, 24, 7.5, 22, 0.28, 0, Math.PI * 2);
  octx.fill();

  // Front ear
  octx.beginPath();
  octx.ellipse(67, 26, 8.2, 23, 0.45, 0, Math.PI * 2);
  octx.fill();

  // Inner front ear (#A7C7E7)
  octx.fillStyle = '#A7C7E7';
  octx.beginPath();
  octx.ellipse(67.5, 26, 4.2, 15, 0.45, 0, Math.PI * 2);
  octx.fill();

  // Fluffy tail
  octx.fillStyle = '#FFFFFF';
  octx.beginPath();
  octx.arc(89, 89, 8.5, 0, Math.PI * 2);
  octx.fill();
  octx.beginPath();
  octx.arc(92, 84, 5.5, 0, Math.PI * 2);
  octx.fill();

  // Hind leg haunch & foot
  octx.beginPath();
  octx.ellipse(76, 88, 13, 15, -0.15, 0, Math.PI * 2);
  octx.fill();
  octx.beginPath();
  octx.ellipse(72, 102, 11, 5.5, -0.05, 0, Math.PI * 2);
  octx.fill();

  // Torso (arched bunny body)
  octx.beginPath();
  octx.ellipse(62, 80, 19, 21, -0.22, 0, Math.PI * 2);
  octx.fill();

  // Front leg & reaching paw
  octx.beginPath();
  octx.ellipse(39, 77, 10, 5.2, -0.22, 0, Math.PI * 2);
  octx.fill();
  octx.beginPath();
  octx.ellipse(48, 99, 10.5, 5.5, 0.08, 0, Math.PI * 2);
  octx.fill();

  // Back paw
  octx.beginPath();
  octx.ellipse(80, 76, 8.5, 4.5, 0.25, 0, Math.PI * 2);
  octx.fill();

  // Head & cute cheeks
  octx.beginPath();
  octx.ellipse(50, 52, 21, 18, -0.08, 0, Math.PI * 2);
  octx.fill();
  octx.beginPath();
  octx.ellipse(39, 57, 9, 7.5, 0, 0, Math.PI * 2);
  octx.fill();

  // Subtle pastel chest shading
  octx.fillStyle = '#A7C7E7';
  octx.beginPath();
  octx.ellipse(54, 75, 7, 9, -0.2, 0, Math.PI * 2);
  octx.fill();

  // Eyes in jeans blue (#3B6998)
  octx.fillStyle = '#3B6998';
  octx.beginPath();
  octx.ellipse(39, 50, 3.1, 4.1, 0, 0, Math.PI * 2);
  octx.fill();
  octx.beginPath();
  octx.ellipse(55, 50, 3.4, 4.3, 0, 0, Math.PI * 2);
  octx.fill();

  // Cute nose
  octx.beginPath();
  octx.ellipse(45, 56, 2.7, 1.8, 0, 0, Math.PI * 2);
  octx.fill();

  // Pink cheek accents (#FF85B3)
  octx.fillStyle = '#FF85B3';
  octx.beginPath();
  octx.ellipse(33, 56, 2.6, 1.7, 0, 0, Math.PI * 2);
  octx.fill();
  octx.beginPath();
  octx.ellipse(60, 56, 2.8, 1.7, 0, 0, Math.PI * 2);
  octx.fill();

  const imgData = octx.getImageData(0, 0, gridSize, gridSize).data;
  const pixels = [];

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const idx = (y * gridSize + x) * 4;
      const r = imgData[idx];
      const b = imgData[idx + 2];
      const a = imgData[idx + 3];
      if (a < 110) continue;

      let color = '#FFFFFF';
      if (r > 230 && b > 150 && b < 200) {
        color = '#FF85B3';
      } else if (r < 100 && b > 120) {
        color = '#3B6998';
      } else if (r < 210 && b > 200) {
        color = '#A7C7E7';
      }

      pixels.push({
        x,
        y,
        color,
        phase: x * 0.2 + y * 0.16,
      });
    }
  }

  return pixels;
}

function drawY2KStar(ctx, cx, cy, outerR, color, alpha) {
  const innerR = outerR * 0.28;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  ctx.lineTo(cx + innerR, cy - innerR);
  ctx.lineTo(cx + outerR, cy);
  ctx.lineTo(cx + innerR, cy + innerR);
  ctx.lineTo(cx, cy + outerR);
  ctx.lineTo(cx - innerR, cy + innerR);
  ctx.lineTo(cx - outerR, cy);
  ctx.lineTo(cx - innerR, cy - innerR);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function IntroOverlay({ onEnter }) {
  const canvasRef = useRef(null);
  const [isLeaving, setIsLeaving] = useState(false);

  const handleEnter = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    window.setTimeout(() => {
      onEnter();
    }, 800);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === 'Enter') {
        handleEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const gridSize = 84;
    const bunnyPixels = createBunnyPixelMap(gridSize);

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const ambientDots = Array.from({ length: 56 }, (_, index) => ({
      x: ((index * 137.5) % 100) / 100,
      y: ((index * 73.1) % 100) / 100,
      phase: index * 0.6,
      color: index % 2 === 0 ? '#3B6998' : '#A7C7E7',
    }));

    const y2kStars = [
      { x: 0.14, y: 0.24, r: 9, color: '#A7C7E7', phase: 0.2 },
      { x: 0.85, y: 0.22, r: 11, color: '#FF85B3', phase: 1.4 },
      { x: 0.2, y: 0.72, r: 7, color: '#FF85B3', phase: 2.3 },
      { x: 0.8, y: 0.7, r: 10, color: '#A7C7E7', phase: 3.1 },
      { x: 0.5, y: 0.14, r: 8, color: '#FFFFFF', phase: 0.9 },
    ];

    const drawBunnyWithDepth = (
      originX,
      originY,
      cellSize,
      time,
      phaseOffset,
      flip,
      depthAlpha = 1
    ) => {
      const gap = Math.max(0.7, cellSize * 0.24);
      const block = Math.max(1.8, cellSize - gap);

      const shadowShiftX = flip ? -cellSize * 2.5 : cellSize * 2.5;
      const shadowShiftY = cellSize * 2.1;

      for (let i = 0; i < bunnyPixels.length; i += 3) {
        const p = bunnyPixels[i];
        const colPos = flip ? gridSize - 1 - p.x : p.x;
        const waveY = prefersReducedMotion
          ? 0
          : Math.sin(time * 2.0 + p.x * 0.08 + phaseOffset) * (cellSize * 0.6);

        ctx.globalAlpha = 0.22 * depthAlpha;
        ctx.fillStyle = '#3B6998';
        ctx.fillRect(
          originX + colPos * cellSize + shadowShiftX,
          originY + p.y * cellSize + waveY + shadowShiftY,
          block,
          block
        );
      }

      for (const p of bunnyPixels) {
        const colPos = flip ? gridSize - 1 - p.x : p.x;
        const waveY = prefersReducedMotion
          ? 0
          : Math.sin(time * 2.0 + p.x * 0.08 + phaseOffset) * (cellSize * 0.6);

        const px = originX + colPos * cellSize;
        const py = originY + p.y * cellSize + waveY;

        const shimmer = prefersReducedMotion
          ? 0.92
          : 0.78 + 0.22 * Math.sin(time * 2.8 + p.phase + phaseOffset);

        ctx.globalAlpha = shimmer * depthAlpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(px, py, block, block);
      }
      ctx.globalAlpha = 1;
    };

    const startTime = performance.now();

    const render = (now) => {
      const time = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const dot of ambientDots) {
        const alpha = prefersReducedMotion
          ? 0.22
          : 0.1 + 0.22 * (0.5 + 0.5 * Math.sin(time * 1.5 + dot.phase));
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(dot.x * width, dot.y * height, 2.5, 2.5);
      }
      ctx.globalAlpha = 1;

      for (const star of y2kStars) {
        const pulse = prefersReducedMotion
          ? 0.75
          : 0.45 + 0.5 * (0.5 + 0.5 * Math.sin(time * 2.1 + star.phase));
        drawY2KStar(
          ctx,
          star.x * width,
          star.y * height,
          star.r,
          star.color,
          pulse
        );
      }

      const cell = Math.max(2.4, Math.min(3.9, width / 235));
      const bunnyW = gridSize * cell;
      const bunnyH = gridSize * cell;

      const centerX = width / 2;
      const centerY = height / 2 - bunnyH * 0.08;

      const float1Y = prefersReducedMotion ? 0 : Math.sin(time * 1.6) * 10;
      const float1X = prefersReducedMotion ? 0 : Math.cos(time * 0.9) * 8;

      const float2Y = prefersReducedMotion ? 0 : Math.sin(time * 1.6 + 1.8) * 11;
      const float2X = prefersReducedMotion ? 0 : Math.cos(time * 0.9 + 1.4) * 8;

      // Right/back bunny (exact previous position & depth)
      drawBunnyWithDepth(
        centerX + bunnyW * 0.08 + float2X,
        centerY - bunnyH * 0.44 + float2Y,
        cell * 0.85,
        time,
        2.1,
        true,
        0.74
      );

      // Left/foreground bunny (exact previous position & size)
      drawBunnyWithDepth(
        centerX - bunnyW * 0.96 + float1X,
        centerY - bunnyH * 0.52 + float1Y,
        cell,
        time,
        0,
        false,
        1
      );

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tela de entrada do portfólio de Amanda"
      onClick={handleEnter}
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-end overflow-hidden bg-[#0A0F1C] pb-14 text-center transition-opacity duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-opacity ${
        isLeaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Spinning minimalist Y2K disc centered in the open gap between the two bunnies */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          isLeaving
            ? 'translate-x-2 -translate-y-6 scale-[6] rotate-[240deg] sm:translate-x-3 sm:-translate-y-8'
            : 'translate-x-2 -translate-y-6 scale-100 rotate-0 sm:translate-x-3 sm:-translate-y-8'
        }`}
      >
        <div className="w-20 opacity-75 sm:w-28 md:w-32">
          <svg
            viewBox="0 0 140 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full animate-[spin_10s_linear_infinite] motion-reduce:animate-none animate-disc-spin"
            
          >
            <circle
              cx="70"
              cy="70"
              r="56"
              fill="#E2E8F0"
              fillOpacity="0.14"
              stroke="#A7C7E7"
              strokeOpacity="0.7"
              strokeWidth="2.5"
            />
            <circle
              cx="70"
              cy="70"
              r="44"
              fill="#3B6998"
              fillOpacity="0.2"
              stroke="#A7C7E7"
              strokeOpacity="0.48"
              strokeWidth="1.4"
              strokeDasharray="6 4"
            />
            <path
              d="M34 52C39 40 50 31 64 29"
              stroke="#FFFFFF"
              strokeOpacity="0.78"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M106 88C101 100 90 109 76 111"
              stroke="#A7C7E7"
              strokeOpacity="0.72"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle
              cx="70"
              cy="70"
              r="19"
              fill="#0A0F1C"
              fillOpacity="0.72"
              stroke="#A7C7E7"
              strokeOpacity="0.72"
              strokeWidth="2"
            />
            <circle
              cx="70"
              cy="70"
              r="7"
              fill="#0A0F1C"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="2"
            />
            <path
              d="M92 40L93.8 45.2L99 47L93.8 48.8L92 54L90.2 48.8L85 47L90.2 45.2L92 40Z"
              fill="#FFFFFF"
              fillOpacity="0.88"
            />
          </svg>
        </div>
      </div>

      {/* Exact previous full-canvas bunnies & stars */}
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 block h-full w-full transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          isLeaving ? 'opacity-0 blur-[10px]' : 'opacity-100 blur-0'
        }`}
        aria-hidden="true"
      />

      {/* Intro texts */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          isLeaving ? 'opacity-0 blur-[10px]' : 'opacity-100 blur-0'
        }`}
      >
        <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-sky-pastel/85">
          Amanda — Portfólio
        </p>
        <p className="mt-2.5 text-sm font-medium text-white/75 transition-opacity hover:text-white">
          Clique em qualquer lugar para entrar
        </p>
      </div>
    </div>
  );
}

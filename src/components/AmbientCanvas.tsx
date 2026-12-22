import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  kind: 'bokeh' | 'spark' | 'petal';
  rot: number;
  vRot: number;
  color: string;
}

interface Streak {
  x: number;
  y: number;
  len: number;
  vx: number;
  vy: number;
  alpha: number;
  life: number;
  maxLife: number;
}

const COLORS = [
  'rgba(242, 184, 128, 0.72)',
  'rgba(226, 125, 137, 0.65)',
  'rgba(255, 226, 196, 0.62)',
  'rgba(196, 86, 108, 0.44)',
  'rgba(255, 240, 220, 0.56)',
];

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;
    let items: Particle[] = [];
    let streaks: Streak[] = [];
    let nextStreakAt = 2400;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Richer layered ambient bokeh, golden dust sparkles & drifting rose petals
      const count = w < 640 ? 48 : 74;
      items = Array.from({ length: count }, (_, i) => {
        const kind: Particle['kind'] =
          i % 6 === 0 ? 'bokeh' : i % 3 === 0 ? 'petal' : 'spark';
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r:
            kind === 'bokeh'
              ? 18 + Math.random() * 26
              : kind === 'petal'
              ? 5 + Math.random() * 6
              : 1.1 + Math.random() * 2.1,
          vx: (Math.random() - 0.5) * (kind === 'petal' ? 0.2 : 0.08),
          vy:
            kind === 'petal'
              ? 0.2 + Math.random() * 0.26
              : -(0.08 + Math.random() * 0.16),
          alpha:
            kind === 'bokeh'
              ? 0.08 + Math.random() * 0.09
              : 0.28 + Math.random() * 0.38,
          phase: Math.random() * Math.PI * 2,
          kind,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.011,
          color: COLORS[i % COLORS.length],
        };
      });
    };

    const spawnStreak = () => {
      streaks.push({
        x: w * (0.25 + Math.random() * 0.7),
        y: Math.random() * (h * 0.45),
        len: 85 + Math.random() * 75,
        vx: -2.2 - Math.random() * 1.4,
        vy: 0.9 + Math.random() * 0.65,
        alpha: 0.45 + Math.random() * 0.28,
        life: 0,
        maxLife: 68 + Math.random() * 30,
      });
    };

    const draw = (time: number) => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);

        // Soft ambient floating particles
        for (const p of items) {
          p.x +=
            p.vx +
            Math.sin(time * 0.00042 + p.phase) *
              (p.kind === 'petal' ? 0.22 : 0.07);
          p.y += p.vy;
          p.rot += p.vRot;

          if (p.kind === 'petal') {
            if (p.y > h + 24) {
              p.y = -24;
              p.x = Math.random() * w;
            }
          } else if (p.y < -36) {
            p.y = h + 36;
            p.x = Math.random() * w;
          }
          if (p.x < -36) p.x = w + 36;
          if (p.x > w + 36) p.x = -36;

          const twinkle = 0.62 + 0.38 * Math.sin(time * 0.0014 + p.phase);

          ctx.save();
          if (p.kind === 'bokeh') {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
            g.addColorStop(0, `rgba(242, 184, 128, ${p.alpha * twinkle})`);
            g.addColorStop(0.55, `rgba(226, 125, 137, ${p.alpha * 0.42})`);
            g.addColorStop(1, 'rgba(226, 125, 137, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.kind === 'petal') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = p.alpha * 0.85;
            ctx.fillStyle = p.color;
            const s = p.r;
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.bezierCurveTo(s * 0.9, -s * 0.4, s * 0.85, s * 0.5, 0, s);
            ctx.bezierCurveTo(-s * 0.85, s * 0.5, -s * 0.9, -s * 0.4, 0, -s);
            ctx.fill();
          } else {
            // Twinkling warm star/dust halo
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.8);
            g.addColorStop(0, `rgba(255, 244, 224, ${p.alpha * twinkle})`);
            g.addColorStop(0.45, `rgba(242, 184, 128, ${p.alpha * 0.35 * twinkle})`);
            g.addColorStop(1, 'rgba(242, 184, 128, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Occasional dreamy golden shooting-star streaks across the sky
        if (time > nextStreakAt) {
          spawnStreak();
          nextStreakAt = time + 3200 + Math.random() * 3400;
        }

        streaks = streaks.filter((s) => s.life < s.maxLife);
        for (const s of streaks) {
          s.life += 1;
          s.x += s.vx;
          s.y += s.vy;
          const progress = s.life / s.maxLife;
          const fade = Math.sin(progress * Math.PI) * s.alpha;

          const grad = ctx.createLinearGradient(
            s.x,
            s.y,
            s.x - s.vx * (s.len / 3),
            s.y - s.vy * (s.len / 3)
          );
          grad.addColorStop(0, `rgba(255, 238, 200, ${fade})`);
          grad.addColorStop(0.4, `rgba(242, 184, 128, ${fade * 0.45})`);
          grad.addColorStop(1, 'rgba(242, 184, 128, 0)');

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * (s.len / 3), s.y - s.vy * (s.len / 3));
          ctx.stroke();
          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    setup();
    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', setup);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setup);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden midnight-bg" aria-hidden="true">
      <div
        className="bokeh-orb-a absolute -top-24 -right-20 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(226, 125, 137, 0.36) 0%, rgba(154, 48, 72, 0.18) 50%, transparent 74%)',
        }}
      />
      <div
        className="bokeh-orb-b absolute -bottom-32 -left-24 w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] rounded-full blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(242, 184, 128, 0.28) 0%, rgba(182, 74, 100, 0.14) 52%, transparent 75%)',
        }}
      />
      <div
        className="bokeh-orb-c absolute top-[38%] left-[52%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(242, 184, 128, 0.22) 0%, rgba(168, 56, 84, 0.12) 55%, transparent 76%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}

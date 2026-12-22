import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface Lantern {
  x: number;
  y: number;
  scale: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swayAmp: number;
  swayFreq: number;
  tilt: number;
  flickerPhase: number;
  alpha: number;
  delay: number;
  age: number;
}

export function SkyLanterns() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lanternsRef = useRef<Lantern[]>([]);
  const rafRef = useRef<number>(0);
  const [launchedCount, setLaunchedCount] = useState(0);

  const drawLantern = (
    ctx: CanvasRenderingContext2D,
    l: Lantern,
    time: number
  ) => {
    const flicker = 0.88 + 0.12 * Math.sin(time * 0.008 + l.flickerPhase);
    const w = 30 * l.scale;
    const h = 40 * l.scale;

    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.tilt);
    ctx.globalAlpha = l.alpha;

    // Wide romantic golden halo like Tangled / Rapunzel lanterns
    const halo = ctx.createRadialGradient(0, 0, w * 0.1, 0, 0, w * 2.5);
    halo.addColorStop(0, `rgba(255, 212, 128, ${0.42 * flicker})`);
    halo.addColorStop(0.35, `rgba(245, 162, 82, ${0.2 * flicker})`);
    halo.addColorStop(1, 'rgba(245, 140, 62, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, w * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted paper lantern silhouette (slightly rounded top, narrower bottom)
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, h * 0.48);
    ctx.bezierCurveTo(-w * 0.56, h * 0.12, -w * 0.58, -h * 0.36, -w * 0.24, -h * 0.48);
    ctx.quadraticCurveTo(0, -h * 0.56, w * 0.24, -h * 0.48);
    ctx.bezierCurveTo(w * 0.58, -h * 0.36, w * 0.56, h * 0.12, w * 0.34, h * 0.48);
    ctx.closePath();

    // Warm translucent glowing paper gradient
    const bodyGrad = ctx.createRadialGradient(0, h * 0.18, w * 0.06, 0, -h * 0.05, h * 0.72);
    bodyGrad.addColorStop(0, `rgba(255, 248, 214, ${0.98 * flicker})`);
    bodyGrad.addColorStop(0.38, `rgba(255, 200, 108, ${0.94 * flicker})`);
    bodyGrad.addColorStop(0.76, `rgba(229, 122, 54, ${0.88 * flicker})`);
    bodyGrad.addColorStop(1, `rgba(176, 74, 34, ${0.82 * flicker})`);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Subtle delicate vertical paper ribs
    ctx.strokeStyle = 'rgba(130, 52, 24, 0.22)';
    ctx.lineWidth = Math.max(0.6, l.scale * 0.8);
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, -h * 0.49);
    ctx.quadraticCurveTo(-w * 0.24, 0, -w * 0.14, h * 0.47);
    ctx.moveTo(w * 0.16, -h * 0.49);
    ctx.quadraticCurveTo(w * 0.24, 0, w * 0.14, h * 0.47);
    ctx.stroke();

    // Glowing bottom rim opening + bright tiny candle core
    ctx.fillStyle = `rgba(255, 244, 198, ${0.95 * flicker})`;
    ctx.beginPath();
    ctx.ellipse(0, h * 0.46, w * 0.3, h * 0.075, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFDF0';
    ctx.beginPath();
    ctx.arc(0, h * 0.41, w * 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  const runLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const step = (time: number) => {
      ctx.clearRect(0, 0, w, h);

      const active: Lantern[] = [];
      for (const l of lanternsRef.current) {
        l.age += 16;
        if (l.age < l.delay) {
          active.push(l);
          continue;
        }

        // Smooth gradual upward drift + romantic wind sway
        l.y -= l.vy;
        l.x += l.vx + Math.sin(time * l.swayFreq + l.swayPhase) * l.swayAmp;
        l.tilt = Math.sin(time * l.swayFreq + l.swayPhase) * 0.09;

        // Soft fade-in at launch and gentle fade-out high in the sky
        const distFromBottom = h + 60 - l.y;
        const fadeIn = Math.min(1, distFromBottom / 140);
        const fadeOut = l.y < h * 0.2 ? Math.max(0, l.y / (h * 0.2)) : 1;
        l.alpha = fadeIn * fadeOut * (0.65 + 0.35 * Math.min(1, l.scale));

        if (l.y > -120 && l.alpha > 0.01) {
          drawLantern(ctx, l, time);
          active.push(l);
        }
      }

      lanternsRef.current = active;
      if (active.length > 0) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = 0;
        ctx.clearRect(0, 0, w, h);
      }
    };

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(step);
    }
  }, []);

  const releaseLanterns = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const batchCount = w < 640 ? 22 : 30;

    // Create varied depth layers: distant hazy small lanterns + glowing close ones
    const batch: Lantern[] = Array.from({ length: batchCount }, (_, i) => {
      const depth = Math.pow(Math.random(), 1.35); // more distant warm lanterns, fewer large close ones
      const scale = 0.42 + depth * 0.85;
      return {
        x: Math.random() * w,
        y: h + 50 + Math.random() * 90,
        scale,
        vy: 0.48 + depth * 0.65 + Math.random() * 0.18,
        vx: (Math.random() - 0.5) * 0.22,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.18 + Math.random() * 0.26,
        swayFreq: 0.0005 + Math.random() * 0.0004,
        tilt: 0,
        flickerPhase: Math.random() * Math.PI * 2,
        alpha: 0,
        delay: i * 180 + Math.random() * 450,
        age: 0,
      };
    }).sort((a, b) => a.scale - b.scale);

    lanternsRef.current = [...lanternsRef.current, ...batch];
    setLaunchedCount((c) => c + 1);
    runLoop();
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Fullscreen Sky Lantern Canvas Overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 w-full h-full"
      />

      {/* Romantic Trigger Button */}
      <div className="relative z-10 flex flex-col items-center justify-center my-8">
        <motion.button
          type="button"
          onClick={releaseLanterns}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="group relative inline-flex items-center gap-2.5 rounded-full border border-[#F7D0A4]/50 bg-[linear-gradient(135deg,rgba(242,184,128,0.22),rgba(226,125,137,0.18))] backdrop-blur-md px-8 py-3.5 text-base text-[#FFF4DE] shadow-[0_14px_38px_-12px_rgba(242,184,128,0.6)] hover:border-[#FFE5B8] transition cursor-pointer"
        >
          <Flame className="w-4 h-4 text-[#FFD18C] fill-[#FFD18C]/75 transition-transform group-hover:-translate-y-0.5" />
          <span>{launchedCount === 0 ? 'أطلقي الفوانيس' : 'أطلقي دفعة كمان'}</span>
        </motion.button>
      </div>
    </>
  );
}

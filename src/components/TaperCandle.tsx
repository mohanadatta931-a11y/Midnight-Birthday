import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';

interface TaperCandleProps {
  eyebrow: string;
  title: string;
  hint: string;
  candleCount: number;
  surpriseTitle: string;
  surpriseText: string;
  surprisePhoto: string;
  surpriseFooter: string;
}

interface FireParticle {
  id: number;
  x: number;
  y: number;
  rot: number;
  size: number;
  delay: number;
  color: string;
  shape: 'spark' | 'petal' | 'confetti';
}

const FIRE_COLORS = ['#F7D0A4', '#F2B880', '#E27D89', '#FFF5EA', '#D95D76'];
const CANDLE_HEIGHTS = [44, 60, 44];

export function TaperCandle({
  eyebrow,
  title,
  hint,
  candleCount,
  surpriseTitle,
  surpriseText,
  surprisePhoto,
  surpriseFooter,
}: TaperCandleProps) {
  const [litMask, setLitMask] = useState<boolean[]>(() =>
    Array.from({ length: candleCount }, () => true)
  );
  const [burstId, setBurstId] = useState(0);

  const allOut = litMask.every((v) => !v);
  const litCount = litMask.filter(Boolean).length;

  const particles = useMemo<FireParticle[]>(() => {
    return Array.from({ length: 48 }, (_, i) => {
      const wave = i < 24 ? 1 : 0.7;
      const angle = (Math.PI * 2 * (i % 24)) / 24 + (Math.random() - 0.5) * 0.22;
      const dist = (72 + Math.random() * 145) * wave;
      const shape: FireParticle['shape'] =
        i % 3 === 0 ? 'spark' : i % 3 === 1 ? 'petal' : 'confetti';
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - (i < 24 ? 70 : 40),
        rot: (Math.random() - 0.5) * 520,
        size: shape === 'spark' ? 4 + Math.random() * 3 : 8 + Math.random() * 6,
        delay: (i < 24 ? 0 : 0.28) + Math.random() * 0.14,
        color: FIRE_COLORS[i % FIRE_COLORS.length],
        shape,
      };
    });
  }, [burstId]);

  const blowOne = (index: number) => {
    if (!litMask[index]) return;
    const next = [...litMask];
    next[index] = false;
    setLitMask(next);
    if (next.every((v) => !v)) {
      setBurstId((n) => n + 1);
    }
  };

  const blowAll = () => {
    if (allOut) return;
    setLitMask(Array.from({ length: candleCount }, () => false));
    setBurstId((n) => n + 1);
  };

  const relight = () => {
    setLitMask(Array.from({ length: candleCount }, () => true));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-w-lg mx-auto px-5 py-16 sm:py-22 text-center"
    >
      <span className="text-xs text-[#F2B880] block mb-1.5">{eyebrow}</span>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7EAE1]">
        {title}
      </h2>
      <p className="text-xs sm:text-sm text-[#C2A4AE] mt-2">
        {allOut ? 'يا رب كل أمنياتك تتحقق' : hint}
      </p>

      {/* Cake Stage */}
      <div className="relative mt-10 flex flex-col items-center justify-end min-h-[270px] select-none">
        {/* Warm ambient candle glow */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: allOut ? 0.12 : 0.25 + (litCount / candleCount) * 0.55,
            scale: allOut ? 0.65 : 0.9 + (litCount / candleCount) * 0.2,
          }}
          transition={{ duration: 0.7 }}
          className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[280px] h-[200px] rounded-full blur-[56px]"
          style={{
            background:
              'radial-gradient(circle, rgba(242, 184, 128, 0.55) 0%, rgba(226, 125, 137, 0.25) 50%, transparent 74%)',
          }}
        />

        {/* Celebratory warm radial flash when blown out */}
        <AnimatePresence>
          {allOut && (
            <motion.div
              key={`flash-${burstId}`}
              initial={{ opacity: 0.9, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.6 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,228,186,0.85) 0%, rgba(226,125,137,0.38) 46%, transparent 74%)',
              }}
            />
          )}
        </AnimatePresence>

        {/* Double-wave Sparklers, Petals & Confetti Explosion */}
        <div
          className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-0 h-0 z-30"
          aria-hidden="true"
        >
          <AnimatePresence>
            {allOut &&
              particles.map((p) => (
                <motion.span
                  key={`${burstId}-${p.id}`}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0, rotate: 0 }}
                  animate={{
                    x: p.x,
                    y: [0, p.y - 24, p.y + 100],
                    opacity: [0, 1, 1, 0],
                    scale: [0.3, 1.15, 0.8],
                    rotate: p.rot,
                  }}
                  transition={{
                    duration: 2.4,
                    delay: p.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute block"
                  style={
                    p.shape === 'spark'
                      ? {
                          width: p.size,
                          height: p.size,
                          borderRadius: '9999px',
                          backgroundColor: '#FFE8BA',
                          boxShadow: '0 0 12px 2px rgba(242,184,128,0.85)',
                        }
                      : p.shape === 'petal'
                      ? {
                          width: p.size,
                          height: p.size * 0.72,
                          borderRadius: '60% 40% 60% 40%',
                          backgroundColor: p.color,
                        }
                      : {
                          width: p.size * 0.85,
                          height: p.size * 0.45,
                          borderRadius: '2px',
                          backgroundColor: p.color,
                        }
                  }
                />
              ))}
          </AnimatePresence>
        </div>

        {/* Artisanal Dark Velvet Cake with ONLY 3 Centered Candles */}
        <div className="relative flex flex-col items-center">
          <div className="relative z-20 flex items-end justify-center gap-7 mb-[-3px]">
            {litMask.map((isLit, i) => (
              <button
                key={i}
                type="button"
                onClick={() => blowOne(i)}
                disabled={!isLit}
                aria-label={`اطفي الشمعة ${i + 1}`}
                className="relative flex flex-col items-center cursor-pointer disabled:cursor-default focus-visible:outline-none px-1.5"
              >
                {!isLit && (
                  <span
                    aria-hidden="true"
                    className="smoke-puff pointer-events-none absolute -top-2 left-1/2 w-2.5 h-2.5 rounded-full bg-[#F7EAE1]/55 blur-[1px]"
                  />
                )}

                <span className="relative w-6 h-10 flex items-end justify-center">
                  <AnimatePresence>
                    {isLit && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.3 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                        className="flame-alive absolute bottom-0 left-1/2 w-[15px] h-[30px]"
                      >
                        <span
                          className="block w-full h-full rounded-[50%_50%_50%_50%_/_66%_66%_34%_34%]"
                          style={{
                            background:
                              'radial-gradient(ellipse at 50% 78%, #FFFDF5 0%, #FFE09A 34%, #E88A35 72%, rgba(210,100,30,0) 82%)',
                            boxShadow: '0 0 20px 6px rgba(242,184,128,0.58)',
                          }}
                        />
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span className="w-[2px] h-2 bg-[#3A251B] rounded-t-full" />
                </span>

                <span
                  className="block w-[8px] rounded-t-[3px] shadow-inner"
                  style={{
                    height: CANDLE_HEIGHTS[i % CANDLE_HEIGHTS.length],
                    background:
                      'linear-gradient(90deg, #B5835A 0%, #F7D7B1 45%, #C9956C 100%)',
                  }}
                />
              </button>
            ))}
          </div>

          {/* Top velvet tier */}
          <div
            className="relative z-10 w-[198px] h-[64px] rounded-t-[16px] overflow-hidden border-t border-[#F7D0A4]/35 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.35)]"
            style={{
              background:
                'linear-gradient(90deg, #4B1525 0%, #732339 45%, #5A1A2C 80%, #3E101E 100%)',
            }}
          >
            <div
              className="absolute top-0 inset-x-0 h-5"
              style={{
                background:
                  'radial-gradient(circle at 50% 0, #FAF0E6 0 11px, transparent 12px) 0 8px/26px 20px repeat-x, linear-gradient(#FAF0E6, #F1DFCE) 0 0/100% 10px no-repeat',
              }}
            />
            <span className="absolute bottom-3 right-6 w-2 h-1.5 rounded-full bg-[#F2B880]/70 rotate-12" />
            <span className="absolute bottom-5 left-9 w-1.5 h-1.5 rounded-full bg-[#F2B880]/60" />
            <span className="absolute bottom-2 left-20 w-2 h-1 rounded-full bg-[#F2B880]/55 -rotate-12" />
          </div>

          {/* Bottom artisanal tier */}
          <div
            className="relative w-[258px] h-[74px] rounded-t-[14px] rounded-b-[12px] overflow-hidden border-t border-[#F7D0A4]/25 shadow-[0_24px_40px_-14px_rgba(0,0,0,0.85)]"
            style={{
              background:
                'linear-gradient(90deg, #2D0F18 0%, #4A1826 42%, #39131E 82%, #240B13 100%)',
            }}
          >
            <div
              className="absolute top-0 inset-x-0 h-4"
              style={{
                background:
                  'radial-gradient(circle at 50% 0, #E27D89 0 9px, transparent 10px) 0 6px/24px 16px repeat-x, linear-gradient(#E88D98, #D16976) 0 0/100% 7px no-repeat',
              }}
            />
            <div className="absolute bottom-3 inset-x-6 h-px bg-gradient-to-r from-transparent via-[#F2B880]/50 to-transparent" />
          </div>

          {/* Matte ceramic stand */}
          <div className="w-[292px] h-3.5 rounded-full bg-gradient-to-b from-[#FAF0E6] to-[#C8B2A6] shadow-[0_14px_26px_-10px_rgba(0,0,0,0.9)] -mt-1" />
        </div>
      </div>

      {/* Action / Unfolding Surprise Card */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          {!allOut ? (
            <motion.button
              key="blow-all"
              type="button"
              onClick={blowAll}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-[#1A090F] bg-[linear-gradient(135deg,#F7D0A4,#E27D89)] shadow-[0_12px_30px_-10px_rgba(242,184,128,0.5)] cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>اطفي الشمع كله</span>
            </motion.button>
          ) : (
            <motion.div
              key={`surprise-${burstId}`}
              initial={{ opacity: 0, y: 26, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-[360px] rounded-[26px] border border-[#F2B880]/30 bg-[#231018]/92 backdrop-blur-md p-4 pb-6 text-center shadow-[0_32px_64px_-22px_rgba(0,0,0,0.88)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] mb-4 bg-[#1a0b11]">
                <img
                  src={surprisePhoto}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F7D0A4]">
                {surpriseTitle}
              </h3>

              <p className="mt-2.5 px-1 text-sm leading-[1.85] text-[#F7EAE1]/90">
                {surpriseText}
              </p>

              <p className="mt-3 text-xs text-[#C2A4AE] border-t border-[#F7EAE1]/10 pt-3">
                {surpriseFooter}
              </p>

              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setBurstId((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B880]/15 border border-[#F2B880]/35 px-4 py-1.5 text-xs text-[#F7D0A4] hover:bg-[#F2B880]/25 transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>شرارة تانية</span>
                </button>
                <button
                  type="button"
                  onClick={relight}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C2A4AE] hover:text-[#FFF5EA] transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ولّعي الشمع</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

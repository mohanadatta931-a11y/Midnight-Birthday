import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronUp, Heart, Mail } from 'lucide-react';

interface BirthdayLetterProps {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  signature: string;
}

export function BirthdayLetter({
  eyebrow,
  title,
  paragraphs,
  signature,
}: BirthdayLetterProps) {
  const [open, setOpen] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-w-md mx-auto px-5 py-12 sm:py-16 text-center"
    >
      <span className="text-sm text-[#F2B880] block mb-1">{eyebrow}</span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7EAE1] mb-7">
        {title}
      </h2>

      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="letter-closed"
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, y: -10 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="group relative w-full rounded-[26px] border border-[#F2B880]/30 bg-[linear-gradient(155deg,#2B131D,#1A0B11)] px-6 py-11 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.88)] overflow-hidden cursor-pointer flex flex-col items-center"
          >
            {/* Subtle glowing ambient sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 opacity-35 group-hover:opacity-55 transition-opacity blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(242,184,128,0.45), rgba(226,125,137,0.2), transparent 70%)',
              }}
            />

            {/* Envelope subtle diagonal fold lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
            >
              <path
                d="M0 0 L200 108 L400 0"
                fill="none"
                stroke="#F2B880"
                strokeWidth="1.2"
              />
            </svg>

            <span className="relative z-10 w-16 h-16 rounded-full bg-[linear-gradient(135deg,#F7D0A4,#E27D89)] flex items-center justify-center shadow-[0_12px_30px_-8px_rgba(242,184,128,0.65)] mb-4">
              <Mail className="w-6 h-6 text-[#1A090F]" />
            </span>

            <span className="relative z-10 font-display text-xl text-[#FFF6EE] font-bold">
              دوسي هنا عشان تفتحي الرسالة
            </span>
          </motion.button>
        ) : (
          <motion.article
            key="letter-open"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full rounded-[26px] border border-[#F2B880]/40 bg-[linear-gradient(165deg,#2A131C,#1B0C12)] px-6 py-8 sm:px-8 sm:py-9 text-right shadow-[0_32px_70px_-24px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Top warm glow highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-60 h-32 rounded-full blur-2xl opacity-35"
              style={{
                background:
                  'radial-gradient(circle, rgba(242,184,128,0.65), transparent 72%)',
              }}
            />

            <div className="relative z-10 flex justify-end mb-4">
              <Heart className="w-5 h-5 text-[#E27D89] fill-[#E27D89]" />
            </div>

            <div className="relative z-10 space-y-4 font-display text-lg sm:text-[1.22rem] leading-[2] text-[#F7EAE1]">
              {paragraphs.map((p, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 * idx }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <div className="relative z-10 mt-7 pt-4 border-t border-[#F7EAE1]/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 text-xs text-[#C2A4AE] hover:text-[#F2B880] transition cursor-pointer"
              >
                <ChevronUp className="w-3.5 h-3.5" />
                <span>اقفلي الرسالة</span>
              </button>

              <p className="font-signature text-3xl text-[#F2B880]">
                {signature}
              </p>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MemoryPhoto } from '../data/birthdayConfig';

interface FilmstripGalleryProps {
  photos: MemoryPhoto[];
}

export function FilmstripGallery({ photos }: FilmstripGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items = [...photos, ...photos];
  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  const moveLightbox = (delta: number) => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + delta + photos.length) % photos.length);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative py-14 sm:py-20"
    >
      <div className="max-w-xl mx-auto px-5 mb-7 text-center">
        <span className="text-sm text-[#F2B880] block mb-1">ذكرياتنا</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7EAE1]">
          شريط الصور بتاعنا
        </h2>
      </div>

      {/* Pure Clean Photo Cards Moving Smoothly */}
      <div
        dir="ltr"
        className={`reel-shell reel-mask relative py-4 overflow-hidden ${
          selectedIndex !== null ? 'is-paused' : ''
        }`}
      >
        <div className="reel-track gap-4 sm:gap-5 px-3">
          {items.map((photo, i) => {
            const realIdx = i % photos.length;
            return (
              <button
                key={`${photo.id}-${i}`}
                type="button"
                onClick={() => setSelectedIndex(realIdx)}
                aria-label={`عرض صورة ${realIdx + 1}`}
                className="group relative shrink-0 w-[206px] sm:w-[234px] rounded-[22px] overflow-hidden border border-[#F2B880]/20 bg-[#231018] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.9)] transition-all duration-500 hover:border-[#F2B880]/45 hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pure Photo Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#0D0509]/92 backdrop-blur-md flex flex-col items-center justify-center p-5 gap-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[360px] rounded-[24px] border border-[#F2B880]/28 bg-[#180B10] overflow-hidden shadow-[0_36px_80px_-20px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="إغلاق"
                className="absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-[#14090E]/75 backdrop-blur-md border border-[#F7EAE1]/20 text-[#F7EAE1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={selectedPhoto.src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[360px] flex items-center justify-between px-2"
            >
              <button
                type="button"
                onClick={() => moveLightbox(-1)}
                className="inline-flex items-center gap-1 text-sm text-[#D7BCC5] hover:text-[#F2B880] transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
                اللي قبلها
              </button>
              <button
                type="button"
                onClick={() => moveLightbox(1)}
                className="inline-flex items-center gap-1 text-sm text-[#D7BCC5] hover:text-[#F2B880] transition cursor-pointer"
              >
                اللي بعدها
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface DayVideoSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
  onVideoPlay: () => void;
  onVideoStop: () => void;
}

export function DayVideoSection({
  eyebrow,
  title,
  subtitle,
  src,
  poster,
  onVideoPlay,
  onVideoStop,
}: DayVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const handleTime = () => {
      if (v.duration > 0) setProgress((v.currentTime / v.duration) * 100);
    };
    const handlePlay = () => {
      setPlaying(true);
      onVideoPlay();
    };
    const handlePause = () => {
      setPlaying(false);
      onVideoStop();
    };
    const handleEnded = () => {
      setPlaying(false);
      setProgress(0);
      onVideoStop();
    };

    v.addEventListener('timeupdate', handleTime);
    v.addEventListener('play', handlePlay);
    v.addEventListener('pause', handlePause);
    v.addEventListener('ended', handleEnded);

    return () => {
      v.removeEventListener('timeupdate', handleTime);
      v.removeEventListener('play', handlePlay);
      v.removeEventListener('pause', handlePause);
      v.removeEventListener('ended', handleEnded);
    };
  }, [onVideoPlay, onVideoStop]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Number(e.target.value);
    v.currentTime = (pct / 100) * v.duration;
    setProgress(pct);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-w-md mx-auto px-5 py-14 sm:py-20 text-center"
    >
      <span className="text-xs text-[#F2B880] block mb-1.5">{eyebrow}</span>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7EAE1]">
        {title}
      </h2>
      <p className="text-xs text-[#C2A4AE] mt-1.5 mb-8">{subtitle}</p>

      {/* Backlit cinema video card */}
      <div className="relative">
        {/* Warm ambient cinema halo */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: playing ? 0.55 : 0.28, scale: playing ? 1.04 : 0.98 }}
          transition={{ duration: 0.9 }}
          className="pointer-events-none absolute -inset-3 rounded-[34px] blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(242,184,128,0.42) 0%, rgba(226,125,137,0.34) 52%, transparent 78%)',
          }}
        />

        <div
          onClick={togglePlay}
          className="group relative rounded-[26px] overflow-hidden border border-[#F2B880]/28 bg-[#12070C] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)] cursor-pointer"
        >
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            playsInline
            preload="metadata"
            className="w-full max-h-[520px] object-cover block"
          />

          {/* Soft vignette overlay when paused */}
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12070C]/85 via-[#12070C]/20 to-[#12070C]/30 transition-opacity duration-500 ${
              playing ? 'opacity-40 group-hover:opacity-80' : 'opacity-100'
            }`}
          />

          {/* Center frosted-glass play button */}
          <div
            className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-400 ${
              playing ? 'opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100' : 'opacity-100 scale-100'
            }`}
          >
            <span className="relative w-18 h-18 rounded-full bg-[#241018]/70 backdrop-blur-md border border-[#F2B880]/55 flex items-center justify-center shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)]">
              {!playing && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.28, 1], opacity: [0.55, 0, 0.55] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full border border-[#F2B880]/50"
                />
              )}
              {playing ? (
                <Pause className="w-7 h-7 text-[#FFF6EE]" />
              ) : (
                <Play className="w-7 h-7 text-[#F7D0A4] fill-[#F7D0A4] mr-[-3px]" />
              )}
            </span>
          </div>

          {/* Minimal bottom controls bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 inset-x-0 p-4 flex items-center gap-3 z-10"
          >
            <div className="relative flex-1 h-4 flex items-center">
              <div className="w-full h-[3px] rounded-full bg-[#F7EAE1]/20 overflow-hidden">
                <div
                  className="h-full bg-[linear-gradient(90deg,#E27D89,#F2B880)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={progress}
                onChange={seek}
                aria-label="تقديم الفيديو"
                className="absolute inset-0 w-full opacity-0 cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'تشغيل صوت الفيديو' : 'كتم صوت الفيديو'}
              className="shrink-0 w-8 h-8 rounded-full bg-[#17090E]/75 backdrop-blur-md border border-[#F7EAE1]/18 flex items-center justify-center text-[#F7EAE1] hover:border-[#F2B880]/50 cursor-pointer"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play } from 'lucide-react';

interface VinylPlayerProps {
  title: string;
  artist: string;
  isPlaying: boolean;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  onToggle: () => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export function VinylPlayer({
  title,
  artist,
  isPlaying,
  audioRef,
  onToggle,
}: VinylPlayerProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 0);

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('durationchange', onMeta);
    onMeta();

    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('durationchange', onMeta);
    };
  }, [audioRef]);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const pct = Number(e.target.value);
    audio.currentTime = (pct / 100) * duration;
    setCurrentTime(audio.currentTime);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="relative max-w-md mx-auto px-5 py-6"
    >
      <div className="rounded-[26px] border border-[#F7EAE1]/12 bg-[#251119]/80 backdrop-blur-md p-5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.75)]">
        <div className="flex items-center gap-4">
          {/* Play / Pause circular icon */}
          <button
            type="button"
            data-audio-toggle="true"
            onClick={onToggle}
            aria-label={isPlaying ? 'إيقاف الأغنية' : 'تشغيل الأغنية'}
            className="shrink-0 w-13 h-13 rounded-full bg-[linear-gradient(135deg,#F2B880,#E27D89)] text-[#190A10] flex items-center justify-center shadow-[0_10px_24px_-10px_rgba(226,125,137,0.75)] hover:brightness-105 active:scale-95 transition cursor-pointer"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current mr-[-2px]" />}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] text-[#F2B880] mb-0.5">
              <Music2 className="w-3 h-3" />
              <span>{artist}</span>
            </div>
            <p className="font-display text-base font-medium text-[#F7EAE1] truncate">
              {title}
            </p>
          </div>

          {/* Animated mini equalizer bars */}
          <div className="shrink-0 flex items-end gap-[3px] h-5 px-1" aria-hidden="true">
            {[0, 0.2, 0.35, 0.1].map((delay, i) => (
              <span
                key={i}
                className={`w-[3px] h-full rounded-full bg-[#F2B880] ${
                  isPlaying ? 'eq-bar' : 'scale-y-[0.25] opacity-40'
                }`}
                style={isPlaying ? { animationDelay: `${delay}s` } : undefined}
              />
            ))}
          </div>
        </div>

        {/* Sleek scrubber */}
        <div className="mt-4">
          <div className="relative h-4 flex items-center">
            <div className="w-full h-[3px] rounded-full bg-[#F7EAE1]/12 overflow-hidden">
              <div
                className="h-full bg-[linear-gradient(90deg,#E27D89,#F2B880)] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={0.1}
              value={progress}
              onChange={handleSeek}
              aria-label="تقديم أو تأخير الأغنية"
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-serif-en text-[#C2A4AE] tabular-nums" dir="ltr">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

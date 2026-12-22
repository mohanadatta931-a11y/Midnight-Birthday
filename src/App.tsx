import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { BIRTHDAY_CONFIG } from './data/birthdayConfig';
import { AmbientCanvas } from './components/AmbientCanvas';
import { VinylPlayer } from './components/VinylPlayer';
import { BirthdayLetter } from './components/BirthdayLetter';
import { FilmstripGallery } from './components/FilmstripGallery';
import { TaperCandle } from './components/TaperCandle';
import { DayVideoSection } from './components/DayVideoSection';
import { LifeLedger } from './components/LifeLedger';
import { SkyLanterns } from './components/SkyLanterns';
import { TypewriterLine } from './components/TypewriterLine';

const BULBS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const wasPlayingBeforeVideo = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const handleVideoPlay = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      wasPlayingBeforeVideo.current = true;
      audio.pause();
    }
  }, []);

  const handleVideoStop = useCallback(() => {
    const audio = audioRef.current;
    if (audio && wasPlayingBeforeVideo.current) {
      wasPlayingBeforeVideo.current = false;
      audio.play().catch(() => {});
    }
  }, []);

  const isEmbedded =
    typeof window !== 'undefined' && window.self !== window.top;
  const wantsAutoplay =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autoplay') === '1';

  // Match Valentine_Bosy11 proven autoplay logic:
  // - Standalone (!isEmbedded): play immediately (or on first gesture if blocked)
  // - Store iframe inactive (isEmbedded && !wantsAutoplay): stay silent
  // - Store iframe active (?autoplay=1): play immediately
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 1;
    audio.loop = true;

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'pointerup',
      'click',
      'touchend',
      'keydown',
    ];

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock, true));
      audio.removeEventListener('canplay', tryPlay);
    };

    const tryPlay = () => {
      if (wasPlayingBeforeVideo.current) return;
      if (audio.paused) {
        audio.muted = false;
        audio.play().then(cleanup).catch(() => {});
      } else {
        cleanup();
      }
    };

    const unlock = (e: Event) => {
      if (wasPlayingBeforeVideo.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-audio-toggle], video')) return;
      if (audio.paused) {
        audio.muted = false;
        audio.play().then(cleanup).catch(() => {});
      } else {
        cleanup();
      }
    };

    if (!isEmbedded || wantsAutoplay) {
      audio.addEventListener('canplay', tryPlay);
      tryPlay();
    }

    events.forEach((ev) =>
      window.addEventListener(ev, unlock, { capture: true, passive: true })
    );

    return cleanup;
  }, [isEmbedded, wantsAutoplay]);

  useEffect(() => {
    document.title = 'كل سنة وإنتي طيبة يا حبيبتي';
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh text-[#F7EAE1] overflow-x-clip">
        <AmbientCanvas />

        <audio
          ref={audioRef}
          src={BIRTHDAY_CONFIG.track.src}
          autoPlay={!isEmbedded || wantsAutoplay}
          loop
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={(e) => {
            if (!wasPlayingBeforeVideo.current) {
              e.currentTarget.currentTime = 0;
              e.currentTarget.play().catch(() => {});
            }
          }}
        />

        {/* Scroll-linked razor-thin golden filament at top */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="pointer-events-none fixed top-0 inset-x-0 z-40 h-[2px] origin-right bg-[linear-gradient(90deg,#E27D89,#F7D0A4,#E27D89)]"
        />

        {/* Gentle warm fairy lights pinned along top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 inset-x-0 z-30 h-9 flex items-start justify-around px-2"
        >
          <div className="absolute top-2 inset-x-0 h-px bg-[#F2B880]/20" />
          {BULBS.map((i) => (
            <span key={i} className="relative flex flex-col items-center mt-2">
              <span className="w-[1px] bg-[#F2B880]/26" style={{ height: i % 2 === 0 ? 7 : 13 }} />
              <span
                className="fairy-bulb block w-2.5 h-2.5 rounded-full bg-[#FFE3B0]"
                style={{
                  animationDelay: `${i * 0.45}s`,
                  boxShadow: '0 0 11px 3px rgba(242,184,128,0.58)',
                }}
              />
            </span>
          ))}
        </div>

        <main className="relative z-10">
          {/* Hero with Sleek Smoked-Wine Glass Portrait Card (using 5.jpg!) */}
          <header className="relative min-h-dvh flex flex-col items-center justify-center px-6 pt-20 pb-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center max-w-md mx-auto"
            >
              {/* Modern Frameless Glass Portrait Card */}
              <div className="relative mb-9">
                {/* Soft backlit amber-rose halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[36px] blur-2xl opacity-45"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(226,125,137,0.48) 0%, rgba(242,184,128,0.28) 55%, transparent 76%)',
                  }}
                />

                <div className="relative w-[246px] sm:w-[274px] rounded-[28px] overflow-hidden border border-[#F2B880]/30 bg-[#221017] shadow-[0_32px_68px_-22px_rgba(0,0,0,0.92)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={BIRTHDAY_CONFIG.portraitSrc}
                      alt=""
                      className="hero-kenburns w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2B880]/30 bg-[#F2B880]/10 px-4 py-1 text-xs text-[#F2B880] mb-4">
                عيد ميلاد سعيد · {BIRTHDAY_CONFIG.dateLabel}
              </span>

              <h1 className="font-signature text-[clamp(1.5rem,6.4vw,2.6rem)] leading-[1.6] text-[#FFF6EE]">
                <TypewriterLine
                  text={BIRTHDAY_CONFIG.heroTitle}
                  active
                  delay={0.3}
                  duration={2.8}
                />
              </h1>

              <p className="mt-3.5 text-sm sm:text-base leading-[1.85] text-[#D7BCC5] max-w-sm">
                {BIRTHDAY_CONFIG.heroSub}
              </p>

              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-10 block w-px h-8 bg-gradient-to-b from-[#F2B880]/70 to-transparent"
              />
            </motion.div>
          </header>

          {/* Sleek Song Card */}
          <VinylPlayer
            title={BIRTHDAY_CONFIG.track.title}
            artist={BIRTHDAY_CONFIG.track.artist}
            isPlaying={isPlaying}
            audioRef={audioRef}
            onToggle={toggleAudio}
          />

          {/* Interactive Opening Birthday Letter Above Photos */}
          <BirthdayLetter {...BIRTHDAY_CONFIG.letter} />

          {/* Auto-Moving Modern Smoked-Wine Memory Strip */}
          <FilmstripGallery photos={BIRTHDAY_CONFIG.memories} />

          {/* Dark Velvet Birthday Cake + 3 Centered Candles + Fireworks Surprise */}
          <TaperCandle {...BIRTHDAY_CONFIG.cake} />

          {/* Cinematic Birthday Day Video Section */}
          <DayVideoSection
            {...BIRTHDAY_CONFIG.video}
            onVideoPlay={handleVideoPlay}
            onVideoStop={handleVideoStop}
          />

          {/* Life Counter */}
          <LifeLedger birthDate={BIRTHDAY_CONFIG.birthDate} />

          {/* Short Warm Birthday Ending + Tangled-Style Sky Lanterns */}
          <footer className="relative max-w-md mx-auto px-6 pt-8 pb-28 text-center">
            <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#F2B880]/45 to-transparent mb-10" />

            <p className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#FFF6EE] leading-relaxed">
              {BIRTHDAY_CONFIG.closing.line1}
            </p>
            <p className="mt-2.5 text-base text-[#DEC7D0]">
              {BIRTHDAY_CONFIG.closing.line2}
            </p>

            <SkyLanterns />

            <p className="mt-6 font-signature text-4xl text-[#F2B880]">
              {BIRTHDAY_CONFIG.closing.signature}
            </p>
          </footer>
        </main>

        {/* Discreet floating audio toggle */}
        <button
          type="button"
          data-audio-toggle="true"
          onClick={toggleAudio}
          aria-label={isPlaying ? 'إيقاف الأغنية' : 'تشغيل الأغنية'}
          className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full border border-[#F2B880]/35 bg-[#251119]/92 backdrop-blur-md text-[#F2B880] flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)] hover:bg-[#F2B880] hover:text-[#1B0A10] transition cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
        </button>
      </div>
    </MotionConfig>
  );
}

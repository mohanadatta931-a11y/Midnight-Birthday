import { motion } from 'framer-motion';

interface TypewriterLineProps {
  text: string;
  active?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Smooth RTL calligraphic reveal that keeps Arabic letter ligatures 100% connected.
 */
export function TypewriterLine({
  text,
  active = true,
  delay = 0.25,
  duration = 2.6,
  className = '',
}: TypewriterLineProps) {
  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      <motion.span
        initial={{ clipPath: 'inset(-45% 0% -45% 100%)' }}
        animate={
          active
            ? { clipPath: 'inset(-45% 0% -45% 0%)' }
            : { clipPath: 'inset(-45% 0% -45% 100%)' }
        }
        transition={{
          duration,
          delay,
          ease: [0.32, 0.08, 0.2, 1],
        }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}

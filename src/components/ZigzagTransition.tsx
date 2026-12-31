import { AnimatePresence, motion } from 'framer-motion';

interface ZigzagTransitionProps {
  active: boolean;
  accentColor: string;
}

const WAVE_PATH =
  'M0,0 L120,0 L160,120 L80,240 L180,360 L90,480 L190,600 L100,720 L170,840 L120,1000 L0,1000 Z';

/**
 * Energetic multi-band wavy zigzag SVG splash transition inspired by buttermax.net.
 */
export function ZigzagTransition({ active, accentColor }: ZigzagTransitionProps) {
  const bands = [
    { color: accentColor, delay: 0 },
    { color: '#ef4444', delay: 0.05 },
    { color: '#ffd600', delay: 0.1 },
    { color: '#2457db', delay: 0.14 }
  ];

  return (
    <AnimatePresence>
      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {bands.map((band, i) => (
            <motion.div
              key={i}
              initial={{ x: '-120%' }}
              animate={{ x: ['-120%', '0%', '120%'] }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.62,
                delay: band.delay,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="absolute inset-y-0 left-0 flex w-[135vw]"
            >
              <div style={{ backgroundColor: band.color }} className="h-full flex-1" />
              <svg
                viewBox="0 0 200 1000"
                preserveAspectRatio="none"
                className="-ml-1 h-full w-28 sm:w-44"
              >
                <path d={WAVE_PATH} fill={band.color} />
              </svg>
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

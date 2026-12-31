import { AnimatePresence, motion } from 'framer-motion';

interface WipeTransitionProps {
  active: boolean;
  accentColor: string;
}

export function WipeTransition({ active, accentColor }: WipeTransitionProps) {
  return (
    <AnimatePresence>
      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 flex flex-col overflow-hidden"
        >
          {[accentColor, '#f4d03f', '#0a0b0e'].map((color, idx) => (
            <motion.div
              key={idx}
              style={{ backgroundColor: color }}
              initial={{ x: '-105%', skewX: -8 }}
              animate={{ x: ['-105%', '0%', '105%'] }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.045,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="h-1/3 w-[115vw]"
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

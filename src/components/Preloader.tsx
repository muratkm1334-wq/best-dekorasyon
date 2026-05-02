import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0); // 0: loading, 1: done

  useEffect(() => {
    const duration = 1800;
    const interval = 16;
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const p = Math.min(100, Math.round((current / steps) * 100));
      setProgress(p);
      if (p >= 100) {
        clearInterval(timer);
        setPhase(1);
        setTimeout(onComplete, 600);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Gold line animation */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Logo animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          className="relative"
        >
          <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-black">
            <img src="/logo.png" alt="BEST" className="h-full w-full object-contain" />
          </div>
          <div className="absolute -inset-4 rounded-full border border-[#d4af37]/20" />
          <div className="absolute -inset-8 rounded-full border border-[#d4af37]/10" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 font-serif text-2xl font-semibold text-gradient-gold"
        >
          BEST Dekorasyon
        </motion.h2>

        {/* Progress bar */}
        <div className="mt-8 w-48">
          <div className="h-[2px] overflow-hidden rounded-full bg-zinc-800">
            <motion.div
              className="h-full bg-gradient-to-r from-[#d4af37] to-[#b8941f]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 text-center text-xs text-zinc-500"
          >
            {progress}%
          </motion.p>
        </div>

        {/* Done phase - expanding line */}
        <AnimatePresence>
          {phase === 1 && (
            <motion.div
              className="absolute inset-0 bg-[#d4af37]"
              initial={{ scaleY: 0, originY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0, originY: 1 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 400, damping: 30 });
  const springY = useSpring(y, { stiffness: 400, damping: 30 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const enter = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, input, textarea, select, [role=button], [data-cursor-hover]")) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", enter);
    const leave = () => setHidden(true);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", enter);
      window.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-6 w-6 -translate-x-3 -translate-y-3 rounded-full border border-[#d4af37]/60 md:block"
        style={{ x: springX, y: springY }}
        animate={{
          scale: hovering ? 2.5 : 1,
          opacity: hidden ? 0 : 1,
          backgroundColor: hovering ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.5)",
          borderColor: hovering ? "rgba(212,175,55,0.6)" : "rgba(212,175,55,0.8)",
        }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-1.5 w-1.5 -translate-x-0.5 -translate-y-0.5 rounded-full bg-[#d4af37] md:block"
        style={{ x, y }}
        animate={{
          opacity: hidden ? 0 : 1,
          scale: hovering ? 0 : 1,
        }}
      />
    </>
  );
}

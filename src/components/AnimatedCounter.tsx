import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function parseNumber(str: string): { value: number; suffix: string } {
  const clean = str.replace(/[^0-9.,]/g, "");
  const num = parseFloat(clean.replace(",", "."));
  const suffix = str.replace(/[0-9.,]/g, "");
  return { value: isNaN(num) ? 0 : num, suffix };
}

export function AnimatedCounter({ text, duration = 2000 }: { text: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState("0");
  const { value, suffix } = parseNumber(text);
  const started = useRef(false);

  useEffect(() => {
    if (!isInView || started.current) return;
    started.current = true;

    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * value);
      setDisplay(current.toLocaleString() + suffix);
      if (progress < 1) requestAnimationFrame(animate);
      else setDisplay(text); // show exact original at end
    };
    requestAnimationFrame(animate);
  }, [isInView, value, suffix, text, duration]);

  return (
    <span ref={ref}>
      {display}
    </span>
  );
}

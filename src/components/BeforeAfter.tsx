import { useRef, useState, useEffect } from "react";
import { useI18n } from "../i18n/I18nProvider";

export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const { t } = useI18n();
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const move = (clientX: number) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const p = ((clientX - r.left) / r.width) * 100;
      setPos(Math.max(0, Math.min(100, p)));
    };
    const onMouseMove = (e: MouseEvent) => dragging.current && move(e.clientX);
    const onTouchMove = (e: TouchEvent) => dragging.current && move(e.touches[0].clientX);
    const onUp = () => (dragging.current = false);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl"
      onMouseDown={(e) => {
        dragging.current = true;
        const r = ref.current!.getBoundingClientRect();
        setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
      }}
      onTouchStart={(e) => {
        dragging.current = true;
        const r = ref.current!.getBoundingClientRect();
        setPos(Math.max(0, Math.min(100, ((e.touches[0].clientX - r.left) / r.width) * 100)));
      }}
    >
      <img src={after} alt="after" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt="before" className="absolute inset-0 h-full object-cover" style={{ width: `${ref.current?.clientWidth ?? 0}px`, maxWidth: "none" }} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.4)]" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 grid h-10 w-10 place-items-center rounded-full bg-white text-black shadow-xl">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5l-7 7 7 7V5zm8 0v14l7-7-7-7z"/></svg>
        </div>
      </div>
      <span className="absolute left-3 top-3 z-10 rounded bg-black/70 px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-white backdrop-blur">
        {t.projects.before}
      </span>
      <span className="absolute right-3 top-3 z-10 rounded bg-[#d4af37]/90 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-black">
        {t.projects.after}
      </span>
    </div>
  );
}

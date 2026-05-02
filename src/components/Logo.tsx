export function Logo({ size = 40, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="relative overflow-hidden rounded-full bg-black"
        style={{ width: size, height: size }}
      >
        <img
          src="/logo.png"
          alt="BEST"
          className="h-full w-full object-contain"
        />
      </div>
      {withText && (
        <div className="leading-none">
          <div className="font-serif text-lg font-semibold tracking-wide text-white">
            <span className="text-gradient-gold">BEST</span>
          </div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-zinc-400">Dekorasyon &amp; İnşaat</div>
        </div>
      )}
    </div>
  );
}

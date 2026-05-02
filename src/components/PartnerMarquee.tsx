const partners = [
  "Bosch Partner",
  "Grohe Approved",
  "ISO 9001",
  "TSE Certified",
  "Knauf Partner",
  "Vitra Preferred",
  "Buderus Partner",
  "Schüder System",
];

export function PartnerMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-black/60 py-5 backdrop-blur">
      <div className="flex overflow-hidden">
        <div className="marquee flex shrink-0 gap-12 whitespace-nowrap pr-12 text-zinc-500">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex shrink-0 gap-12 pr-12">
              {partners.map((x, i) => (
                <span key={i} className="font-serif text-xl tracking-wider">
                  <span className="text-[#d4af37]">✦</span>&nbsp;&nbsp;{x}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

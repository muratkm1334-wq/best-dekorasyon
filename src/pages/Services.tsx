import { ArrowRight, Check } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { SectionHeader, FadeIn } from "../components/Section";

export function Services({ onQuote }: { onQuote: () => void }) {
  const { t } = useI18n();
  const images = [
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
  ];

  return (
    <>
      <section className="relative pt-40 pb-16">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
          <SectionHeader eyebrow={t.services.sub} title={t.services.title} />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="space-y-20">
            {t.services.items.map((s, i) => {
              const reverse = i % 2 === 1;
              return (
                <FadeIn key={i}>
                  <div className={`grid items-center gap-10 lg:grid-cols-2 ${reverse ? "lg:[direction:rtl]" : ""}`}>
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 [direction:ltr]">
                      <img src={images[i % images.length]} alt={s.t} className="aspect-[4/3] w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-[#d4af37] px-3 py-1 text-xs font-bold uppercase text-black">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="[direction:ltr]">
                      <h3 className="font-serif text-3xl font-semibold text-white sm:text-4xl">{s.t}</h3>
                      <p className="mt-4 text-base leading-relaxed text-zinc-300">{s.d}</p>
                      <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                        {[1, 2, 3, 4].map((k) => (
                          <li key={k} className="flex items-start gap-2">
                            <Check size={16} className="mt-0.5 shrink-0 text-[#d4af37]" />
                            <span>{["Premium materials", "Expert team", "Warranty included", "On-time delivery"][k - 1]}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        onClick={onQuote}
                        className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#d4af37]/40 bg-[#d4af37]/5 px-6 py-3 text-sm font-semibold text-[#d4af37] hover:bg-[#d4af37]/10"
                      >
                        {t.nav.quote} <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

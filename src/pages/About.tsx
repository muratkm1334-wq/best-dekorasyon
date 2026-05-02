import { Award, ShieldCheck, Star, Zap } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { SectionHeader, FadeIn } from "../components/Section";

export function About() {
  const { t } = useI18n();
  const Icons = [Award, ShieldCheck, Star, Zap];
  return (
    <>
      <section className="relative pt-40 pb-16">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
          <SectionHeader eyebrow={t.about.sub} title={t.about.title} />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <FadeIn>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80"
                alt="Construction"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-base leading-relaxed text-zinc-300">{t.about.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">{t.about.p2}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.about.values.map((v, i) => {
                const Icon = Icons[i];
                return (
                  <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <Icon className="mb-3 text-[#d4af37]" size={24} />
                    <h4 className="font-serif text-lg text-white">{v.t}</h4>
                    <p className="mt-1 text-sm text-zinc-400">{v.d}</p>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeader title="2005 → 2026" subtitle="20 yıl, 450+ proje, sınırsız tutku." />
          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[#d4af37]/60 to-transparent sm:left-1/2 sm:-translate-x-1/2" />
            {[
              { y: "2005", t: "Kuruluş", d: "BEST Dekorasyon, İstanbul'da kuruldu." },
              { y: "2010", t: "100. Proje", d: "İlk 100 lüks proje teslim edildi." },
              { y: "2016", t: "Bodrum Ofisi", d: "Ege kıyılarında villa projeleri başladı." },
              { y: "2022", t: "Akıllı Ev Bölümü", d: "Smart-home çözümleri portföye eklendi." },
              { y: "2026", t: "Bugün", d: "32 uzman ile uluslararası projelere imza." },
            ].map((m, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className={`relative mb-10 sm:grid sm:grid-cols-2 sm:gap-10 ${i % 2 ? "" : ""}`}>
                  <div className={`pl-12 sm:pl-0 ${i % 2 ? "sm:order-2 sm:pl-10" : "sm:pr-10 sm:text-right"}`}>
                    <div className="font-serif text-3xl text-gradient-gold">{m.y}</div>
                    <h4 className="font-serif text-xl text-white">{m.t}</h4>
                    <p className="mt-1 text-sm text-zinc-400">{m.d}</p>
                  </div>
                  <div className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#d4af37] ring-4 ring-[#d4af37]/20 sm:left-1/2" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import { Star, Award, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { useDB } from "../store/dataStore";
import { Logo } from "../components/Logo";
import { SectionHeader, FadeIn } from "../components/Section";
import { BeforeAfter } from "../components/BeforeAfter";
import { HeroSection } from "../components/HeroVideo";
import { FAQ } from "../components/FAQ";

export function Home({ onQuote }: { onQuote: () => void }) {
  const { t } = useI18n();
  const db = useDB();
  const featured = db.projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <HeroSection onQuote={onQuote} />

      {/* SERVICES */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow={t.services.sub} title={t.services.title} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((s, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-950 to-black p-8 transition-all hover:border-[#d4af37]/40">
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#d4af37]/0 blur-2xl transition-all group-hover:bg-[#d4af37]/20" />
                  <div className="relative">
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/5 font-serif text-2xl text-gradient-gold">
                      0{i + 1}
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-white">{s.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{s.d}</p>
                    <Link to="/services" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#d4af37] hover:gap-3 transition-all">
                      {t.projects.view} <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <FadeIn>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#d4af37]">— {t.about.sub} —</p>
            <h2 className="font-serif text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              {t.about.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-zinc-300">{t.about.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">{t.about.p2}</p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#d4af37]/40 px-6 py-3 text-sm font-semibold text-[#d4af37] hover:bg-[#d4af37]/10"
            >
              {t.nav.about} <ArrowRight size={14} />
            </Link>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { Icon: Award, ...t.about.values[0] },
                { Icon: ShieldCheck, ...t.about.values[1] },
                { Icon: Star, ...t.about.values[2] },
                { Icon: Zap, ...t.about.values[3] },
              ].map(({ Icon, t: title, d }, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-6 backdrop-blur"
                >
                  <Icon className="mb-3 text-[#d4af37]" size={26} />
                  <h4 className="font-serif text-xl text-white">{title}</h4>
                  <p className="mt-1.5 text-sm text-zinc-400">{d}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow={t.projects.sub} title={t.projects.title} />
          <div className="grid gap-6 lg:grid-cols-3">
            {featured.map((p, i) => (
              <FadeIn key={p.id} delay={i * 0.1}>
                <Link to="/projects" className="group block overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={p.cover}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-[#d4af37]/40 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#d4af37] backdrop-blur">
                      {p.category}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="text-xs uppercase tracking-wider text-zinc-300">{p.location} • {p.year}</p>
                      <h3 className="mt-1 font-serif text-2xl text-white">{p.title}</h3>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
            >
              {t.projects.all} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* BEFORE/AFTER */}
      {db.projects[0] && (
        <section className="relative py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <SectionHeader eyebrow={`${t.projects.before} • ${t.projects.after}`} title={db.projects[0].title} />
            <FadeIn>
              <BeforeAfter before={db.projects[0].before} after={db.projects[0].after} />
            </FadeIn>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#d4af37]/[0.03] to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow={t.testimonials.sub} title={t.testimonials.title} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {db.testimonials.map((tt, i) => (
              <FadeIn key={tt.id} delay={i * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-950 to-black p-7">
                  <div className="mb-3 flex gap-0.5 text-[#d4af37]">
                    {Array.from({ length: tt.rating }).map((_, k) => (
                      <Star key={k} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-zinc-300">"{tt.text}"</p>
                  <div className="mt-5 border-t border-white/5 pt-4">
                    <div className="font-serif text-base text-white">{tt.name}</div>
                    <div className="text-xs text-zinc-500">{tt.role}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-gradient-to-br from-zinc-950 via-black to-zinc-950 p-10 text-center sm:p-16">
              <div className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#d4af37]/20 blur-3xl" />
              <div className="relative">
                <Logo size={56} withText={false} />
                <h3 className="mt-6 font-serif text-3xl font-semibold text-white sm:text-5xl">
                  {t.contact.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-zinc-400">{t.contact.sub}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={onQuote}
                    className="rounded-md bg-gradient-to-r from-[#d4af37] to-[#b8941f] px-7 py-3.5 text-sm font-semibold text-black shadow-xl shadow-[#d4af37]/20"
                  >
                    {t.hero.cta1}
                  </button>
                  <Link
                    to="/contact"
                    className="rounded-md border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white"
                  >
                    {t.nav.contact}
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />
    </>
  );
}

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { useDB } from "../store/dataStore";
import { AnimatedCounter } from "./AnimatedCounter";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor">
    <path d="M16 .4C7.4.4.4 7.4.4 16c0 2.8.8 5.5 2.2 7.9L0 32l8.4-2.2c2.3 1.3 4.9 2 7.6 2C24.6 31.8 31.6 24.7 31.6 16 31.6 7.4 24.6.4 16 .4zm0 28.7c-2.4 0-4.7-.6-6.7-1.9l-.5-.3-5 1.3 1.3-4.9-.3-.5C3.5 20.7 2.8 18.4 2.8 16 2.8 8.7 8.7 2.8 16 2.8S29.2 8.7 29.2 16 23.3 29.1 16 29.1zm7.3 19c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2s-1 1.3-1.3 1.5c-.2.2-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7s-.9-2.2-1.3-3c-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.3 0 2 1.4 3.9 1.6 4.2.2.3 2.8 4.3 6.8 6 1 .4 1.7.7 2.3.9.9.3 1.8.2 2.5.2.8-.1 2.4-1 2.7-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5z" />
  </svg>
);

export function HeroSection({ onQuote }: { onQuote: () => void }) {
  const { t } = useI18n();
  const db = useDB();

  return (
    <section className="noise relative min-h-screen overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-30"
          poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2200&q=80"
        >
          <source src="https://cdn.pixabay.com/video/2020/07/30/45265-445914387_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black" />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      {/* Floating gold orbs */}
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-32 lg:px-8 lg:pt-36">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-3 self-start rounded-full border border-[#d4af37]/30 bg-[#d4af37]/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d4af37]" />
          {t.hero.tag}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl xl:text-8xl"
        >
          {t.hero.title1}
          <br />
          <span className="text-gradient-gold">{t.hero.title2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <button
            onClick={onQuote}
            className="group inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#d4af37] to-[#b8941f] px-7 py-4 text-sm font-semibold text-black shadow-2xl shadow-[#d4af37]/20 transition-all hover:shadow-[#d4af37]/50"
          >
            {t.hero.cta1}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href={`https://wa.me/${db.content.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#25D366]/60 hover:text-[#25D366]"
          >
            <WhatsAppIcon /> {t.hero.cta2}
          </a>
          <a
            href={`tel:${db.content.phone}`}
            className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#d4af37]/60 hover:text-[#d4af37]"
          >
            <Phone size={16} /> {t.hero.cta3}
          </a>
        </motion.div>

        {/* Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md sm:grid-cols-4"
        >
          {t.hero.stats.map((s, i) => (
            <div key={i} className="bg-black/40 p-5 sm:p-7">
              <div className="font-serif text-3xl font-semibold text-gradient-gold sm:text-4xl">
                <AnimatedCounter text={s.n} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-zinc-400">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Partner Marquee */}
      <div className="relative z-10 border-y border-white/5 bg-black/60 py-5 backdrop-blur">
        <div className="flex overflow-hidden">
          <div className="marquee flex shrink-0 gap-12 whitespace-nowrap pr-12 text-zinc-500">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex shrink-0 gap-12 pr-12">
                {["Bosch Partner", "Grohe Approved", "ISO 9001", "TSE Certified", "Knauf Partner", "Vitra Preferred", "Buderus Partner", "Schüder System"].map((x, i) => (
                  <span key={i} className="font-serif text-xl tracking-wider">
                    <span className="text-[#d4af37]">✦</span>&nbsp;&nbsp;{x}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

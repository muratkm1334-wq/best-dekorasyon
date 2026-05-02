import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { useDB, type Project } from "../store/dataStore";
import { SectionHeader } from "../components/Section";
import { BeforeAfter } from "../components/BeforeAfter";

export function Projects() {
  const { t } = useI18n();
  const db = useDB();
  const cats = [t.projects.all, ...t.projects.categories];
  const [active, setActive] = useState(cats[0]);
  const [open, setOpen] = useState<Project | null>(null);

  // Match by index in original Turkish categories
  const trCats = ["Konut", "Villa", "Ofis", "Ticari"];
  const filtered = db.projects.filter((p) => {
    if (active === cats[0]) return true;
    const idx = cats.indexOf(active) - 1; // 0-based
    return p.category === trCats[idx] || p.category === active;
  });

  return (
    <>
      <section className="relative pt-40 pb-10">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
          <SectionHeader eyebrow={t.projects.sub} title={t.projects.title} />
          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active === c
                    ? "bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-black"
                    : "border border-white/10 bg-white/5 text-zinc-300 hover:border-[#d4af37]/40 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.button
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  onClick={() => setOpen(p)}
                  className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 text-left"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={p.cover} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-[#d4af37]/40 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#d4af37] backdrop-blur">
                    {p.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-serif text-xl text-white">{p.title}</h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-zinc-300">
                      <span className="flex items-center gap-1"><MapPin size={11} /> {p.location}</span>
                      <span className="flex items-center gap-1"><Calendar size={11} /> {p.year}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Detail modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/85 p-4 backdrop-blur"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-8 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-950"
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-black"
              >
                <X size={18} />
              </button>
              <BeforeAfter before={open.before} after={open.after} />
              <div className="p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#d4af37]">{open.category}</span>
                <h3 className="mt-2 font-serif text-3xl text-white">{open.title}</h3>
                <div className="mt-2 flex items-center gap-4 text-sm text-zinc-400">
                  <span className="flex items-center gap-1"><MapPin size={13} /> {open.location}</span>
                  <span className="flex items-center gap-1"><Calendar size={13} /> {open.year}</span>
                </div>
                <p className="mt-4 text-zinc-300">{open.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

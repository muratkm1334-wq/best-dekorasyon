import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";

export function QuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setSent(false);
    } else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-gradient-to-br from-zinc-950 via-black to-zinc-950 p-8 shadow-2xl shadow-[#d4af37]/10"
          >
            <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[#d4af37]/20 blur-3xl" />
            <button
              onClick={onClose}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:text-white"
            >
              <X size={16} />
            </button>

            {!sent ? (
              <>
                <div className="mb-6">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">{t.nav.quote}</p>
                  <h3 className="font-serif text-3xl font-semibold text-white">{t.quote.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{t.quote.sub}</p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                    setTimeout(onClose, 2200);
                  }}
                  className="space-y-3"
                >
                  <Field placeholder={t.contact.name} type="text" />
                  <div className="grid grid-cols-2 gap-3">
                    <Field placeholder={t.contact.phone} type="tel" />
                    <Field placeholder={t.contact.email} type="email" />
                  </div>
                  <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 outline-none focus:border-[#d4af37]/60">
                    <option className="bg-zinc-900">{t.contact.service}</option>
                    {t.services.items.map((s, i) => (
                      <option key={i} className="bg-zinc-900">{s.t}</option>
                    ))}
                  </select>
                  <textarea
                    placeholder={t.contact.message}
                    rows={3}
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#d4af37]/60"
                  />
                  <button
                    type="submit"
                    className="group relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-[#d4af37] to-[#b8941f] py-3.5 text-sm font-semibold text-black shadow-lg shadow-[#d4af37]/20 transition-all hover:shadow-[#d4af37]/40"
                  >
                    {t.quote.submit}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-[#d4af37]/20 text-[#d4af37]">
                  <Check size={28} />
                </div>
                <h3 className="font-serif text-2xl text-white">{t.contact.sent}</h3>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      required
      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#d4af37]/60"
    />
  );
}

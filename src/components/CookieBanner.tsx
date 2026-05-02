import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("best_cookie_consent");
    if (!accepted) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-0 inset-x-0 z-50 border-t border-[#d4af37]/20 bg-gradient-to-r from-zinc-950 via-black to-zinc-950 p-4 shadow-2xl backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:gap-6">
        <div className="flex items-center gap-3">
          <ShieldCheck size={20} className="shrink-0 text-[#d4af37]" />
          <p className="text-sm leading-relaxed text-zinc-300">
            Bu site, deneyiminizi iyileştirmek için çerezleri kullanır. Devam ederek{" "}
            <a href="#" className="text-[#d4af37] underline">KVKK Aydınlatma Metni</a>'ni kabul etmiş olursunuz.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => {
              localStorage.setItem("best_cookie_consent", "1");
              setShow(false);
            }}
            className="rounded-md bg-gradient-to-r from-[#d4af37] to-[#b8941f] px-5 py-2 text-xs font-semibold text-black"
          >
            Kabul Et
          </button>
          <button
            onClick={() => setShow(false)}
            className="rounded-md border border-white/10 bg-white/5 px-5 py-2 text-xs text-zinc-300"
          >
            Kapat
          </button>
        </div>
      </div>
    </motion.div>
  );
}

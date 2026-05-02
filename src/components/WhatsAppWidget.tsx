import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X } from "lucide-react";
import { useDB } from "../store/dataStore";
import { useI18n } from "../i18n/I18nProvider";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor">
    <path d="M16 .4C7.4.4.4 7.4.4 16c0 2.8.8 5.5 2.2 7.9L0 32l8.4-2.2c2.3 1.3 4.9 2 7.6 2C24.6 31.8 31.6 24.7 31.6 16 31.6 7.4 24.6.4 16 .4zm0 28.7c-2.4 0-4.7-.6-6.7-1.9l-.5-.3-5 1.3 1.3-4.9-.3-.5C3.5 20.7 2.8 18.4 2.8 16 2.8 8.7 8.7 2.8 16 2.8S29.2 8.7 29.2 16 23.3 29.1 16 29.1zm7.3-9.8c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2s-1 1.3-1.3 1.5c-.2.2-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7s-.9-2.2-1.3-3c-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.3 0 2 1.4 3.9 1.6 4.2.2.3 2.8 4.3 6.8 6 1 .4 1.7.7 2.3.9.9.3 1.8.2 2.5.2.8-.1 2.4-1 2.7-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5z"/>
  </svg>
);

export function WhatsAppWidget() {
  const db = useDB();
  const { lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  const sendToWA = () => {
    const text = msg || (lang === "ar" ? "مرحبًا، أحتاج إلى استفسار عن خدماتكم" : "Merhaba, hizmetleriniz hakkında bilgi almak istiyorum.");
    window.open(`https://wa.me/${db.content.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    setMsg("");
    setOpen(false);
  };

  return (
    <>
      {/* Chat bubble */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-20 z-40 w-[320px] overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-zinc-950 shadow-2xl right-5 rtl:right-auto rtl:left-5"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#075E54] to-[#128C7E] p-4">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-white/20 text-white">
                <WhatsAppIcon />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">BEST Dekorasyon</div>
                <div className="text-xs text-white/70">Çevrimiçi</div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto text-white/60 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-cover p-4">
              <div className="relative mb-3 max-w-[85%] rounded-lg rounded-tl-sm bg-white px-3 py-2 text-sm shadow">
                <p className="text-zinc-700">Merhaba! 👋 Size nasıl yardımcı olabiliriz? Hemen yazın, en kısa sürede dönüş yapalım.</p>
                <span className="mt-1 block text-right text-[10px] text-zinc-400">Şimdi</span>
              </div>
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 border-t border-white/10 bg-zinc-950 p-3">
              <input
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendToWA()}
                placeholder="Mesajınızı yazın..."
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#25D366]"
              />
              <button
                onClick={sendToWA}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-110"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-transform hover:scale-110"
        aria-label="WhatsApp Chat"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
        <WhatsAppIcon />
      </motion.button>
    </>
  );
}

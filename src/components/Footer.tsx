import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { useI18n } from "../i18n/I18nProvider";
import { useDB } from "../store/dataStore";
import { Mail, Phone, MapPin } from "lucide-react";

const Instagram = (p: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 16} height={p.size ?? 16} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);
const Facebook = (p: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 16} height={p.size ?? 16} fill="currentColor"><path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.4-2 2-2h2V2h-3.5C10.5 2 9 4 9 6.5V10H6v4h3v8h4z"/></svg>
);

export function Footer() {
  const { t } = useI18n();
  const db = useDB();

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-gradient-to-b from-black to-zinc-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo size={44} />
          <p className="text-sm leading-relaxed text-zinc-400">{t.footer.about}</p>
          <div className="flex gap-2 pt-2">
            <a
              href="https://www.instagram.com/bestdekor_insaat/"
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-[#d4af37]/40 hover:text-[#d4af37]"
            >
              <Instagram size={15} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-[#d4af37]/40 hover:text-[#d4af37]"
            >
              <Facebook size={15} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">{t.footer.links}</h4>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            <li><Link to="/" className="hover:text-white">{t.nav.home}</Link></li>
            <li><Link to="/services" className="hover:text-white">{t.nav.services}</Link></li>
            <li><Link to="/projects" className="hover:text-white">{t.nav.projects}</Link></li>
            <li><Link to="/about" className="hover:text-white">{t.nav.about}</Link></li>
            <li><Link to="/contact" className="hover:text-white">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">{t.footer.contact}</h4>
          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#d4af37]" />
              <span>{db.content.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-[#d4af37]" />
              <a href={`tel:${db.content.phone}`}>{db.content.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-[#d4af37]" />
              <a href={`mailto:${db.content.email}`}>{db.content.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">{t.footer.newsletter}</h4>
          <p className="mb-3 text-sm text-zinc-400">{t.footer.newsletterSub}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("✓");
            }}
            className="flex overflow-hidden rounded-md border border-white/10 bg-white/5 focus-within:border-[#d4af37]/50"
          >
            <input
              type="email"
              required
              placeholder="email@..."
              className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-zinc-500"
            />
            <button className="bg-gradient-to-r from-[#d4af37] to-[#b8941f] px-3 text-xs font-semibold text-black">
              {t.footer.subscribe}
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-zinc-500 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} BEST Dekorasyon &amp; İnşaat. {t.footer.rights}</p>
          <Link to="/admin" className="hover:text-[#d4af37]">{t.nav.admin}</Link>
        </div>
      </div>
    </footer>
  );
}

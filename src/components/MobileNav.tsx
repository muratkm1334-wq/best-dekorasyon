import { Home, Briefcase, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useI18n } from "../i18n/I18nProvider";

export function MobileNav() {
  const { t } = useI18n();
  const loc = useLocation();

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 flex h-16 items-center justify-around border-t border-white/10 bg-black/90 backdrop-blur-xl sm:hidden">
      {[
        { to: "/", icon: Home, label: t.nav.home },
        { to: "/projects", icon: Briefcase, label: t.nav.projects },
        { to: "/contact", icon: Mail, label: t.nav.contact },
      ].map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={`flex flex-col items-center gap-1 text-[10px] ${loc.pathname === item.to ? "text-[#d4af37]" : "text-zinc-400"}`}
        >
          <item.icon size={20} />
          {item.label}
        </Link>
      ))}
    </div>
  );
}

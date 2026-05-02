import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("best_theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("best_theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark((v) => !v)}
      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-[#d4af37]/40 hover:text-[#d4af37]"
      aria-label="Toggle theme"
      title={dark ? "Açık Tema" : "Koyu Tema"}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

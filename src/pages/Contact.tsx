import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Check } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { useDB } from "../store/dataStore";
import { SectionHeader, FadeIn } from "../components/Section";

export function Contact() {
  const { t } = useI18n();
  const db = useDB();
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="relative pt-40 pb-12">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
          <SectionHeader eyebrow={t.contact.sub} title={t.contact.title} />
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {[
            { Icon: MapPin, l: t.contact.address, v: db.content.address },
            { Icon: Phone, l: t.contact.phoneLabel, v: db.content.phone, href: `tel:${db.content.phone}` },
            { Icon: Mail, l: t.contact.emailLabel, v: db.content.email, href: `mailto:${db.content.email}` },
            { Icon: Clock, l: t.contact.hours, v: t.contact.hoursVal },
          ].map(({ Icon, l, v, href }, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-white/10 bg-gradient-to-br from-zinc-950 to-black p-6">
                <Icon className="mb-3 text-[#d4af37]" size={22} />
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{l}</p>
                {href ? (
                  <a href={href} className="mt-1 block text-sm text-white hover:text-[#d4af37]">{v}</a>
                ) : (
                  <p className="mt-1 text-sm text-white">{v}</p>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-5 lg:px-8">
          <FadeIn className="lg:col-span-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setTimeout(() => setSent(false), 4000);
              }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-950 to-black p-7"
            >
              <h3 className="font-serif text-2xl text-white">{t.contact.title}</h3>
              <p className="mt-1 text-sm text-zinc-400">{t.contact.sub}</p>
              <div className="mt-6 space-y-3">
                <Input placeholder={t.contact.name} type="text" />
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder={t.contact.phone} type="tel" />
                  <Input placeholder={t.contact.email} type="email" />
                </div>
                <textarea
                  required
                  rows={5}
                  placeholder={t.contact.message}
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#d4af37]/60"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-[#d4af37] to-[#b8941f] py-3.5 text-sm font-semibold text-black shadow-lg"
                >
                  {sent ? <span className="inline-flex items-center gap-2"><Check size={14} /> {t.contact.sent}</span> : t.contact.send}
                </button>
              </div>
            </form>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Bagdat+Caddesi+Kadikoy+Istanbul&output=embed"
                className="h-[480px] w-full grayscale invert-[0.92] hue-rotate-180 contrast-90"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function Input(p: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...p}
      required
      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#d4af37]/60"
    />
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { FadeIn } from "./Section";

const faqs = {
  tr: [
    { q: "Tadilat süresi ne kadar sürer?", a: "Projenin büyüklüğüne göre değişir. 100 m² bir daire için komple tadilat ortalama 4-6 hafta sürer. Net süre, keşif sonrası detaylı plan ile belirlenir." },
    { q: "Garanti veriyor musunuz?", a: "Evet, tüm işçilik ve malzemelerimiz için 2 yıl garanti sunuyoruz. Garanti kapsamı sözleşmede detaylı olarak belirtilir." },
    { q: "Fiyat teklifi nasıl alabilirim?", a: "Sitemizdeki 'Teklif Al' formunu doldurabilir veya WhatsApp üzerinden bize ulaşabilirsiniz. Ücretsiz keşif ve teklif sunuyoruz." },
    { q: "Anahtar teslim proje nedir?", a: "Anahtar teslim projede, tasarım aşamasından teslimata kadar tüm süreçleri sizin için yönetiyoruz. Siz sadece anahtarı alıp yerleşiyorsunuz." },
    { q: "Hangi markalarla çalışıyorsunuz?", a: "Bosch, Grohe, Vitra, Knauf, Buderus, Schüder gibi dünya markalarıyla çalışıyoruz. Müşterinin tercihi doğrultusunda alternatif markalar da kullanılabilir." },
    { q: "Taksit imkanı var mı?", a: "Evet, kredi kartı ile 12 aya kadar taksit imkanı sunuyoruz. Ayrıca havale/EFT ile ödeme seçenekleri de mevcuttur." },
  ],
  en: [
    { q: "How long does a renovation take?", a: "Depends on project size. A 100 m² apartment typically takes 4-6 weeks. Exact timing is determined after the free survey." },
    { q: "Do you offer a warranty?", a: "Yes, 2-year warranty on all workmanship and materials, detailed in your contract." },
    { q: "How can I get a quote?", a: "Fill out our quote form or reach us on WhatsApp. We offer free survey and quotation." },
    { q: "What is a turnkey project?", a: "We manage everything from design to delivery. You just turn the key and move in." },
    { q: "Which brands do you work with?", a: "Bosch, Grohe, Vitra, Knauf, Buderus, Schüder and more. Alternatives available per your preference." },
    { q: "Is installment payment available?", a: "Yes, up to 12 installments by credit card. Wire transfer and cash options also available." },
  ],
  ru: [
    { q: "Сколько длится ремонт?", a: "Зависит от размера проекта. Квартира 100 м² обычно занимает 4-6 недель. Точные сроки — после бесплатного осмотра." },
    { q: "Есть ли гарантия?", a: "Да, 2 года гарантии на все работы и материалы, подробно указано в договоре." },
    { q: "Как получить смету?", a: "Заполните форму на сайте или напишите в WhatsApp. Бесплатный выезд и смета." },
    { q: "Что такое проект «под ключ»?", a: "Мы управляем всем от дизайна до сдачи. Вы просто получаете ключи." },
    { q: "С какими брендами вы работаете?", a: "Bosch, Grohe, Vitra, Knauf, Buderus, Schüder и другие. По вашему желанию." },
    { q: "Есть ли рассрочка?", a: "Да, до 12 месяцев по кредитной карте. Также перевод и наличный расчёт." },
  ],
  ar: [
    { q: "كم تستغرق عملية التجديد؟", a: "يعتمد على حجم المشروع. شقة 100 م² تستغرق عادة 4-6 أسابيع. المدة الدقيقة تُحدد بعد الكشف المجاني." },
    { q: "هل تقدمون ضمانًا؟", a: "نعم، ضمان لمدة سنتين على جميع الأعمال والمواد، موضح في العقد." },
    { q: "كيف أحصل على عرض سعر؟", a: "املأ نموذج العرض على موقعنا أو تواصل عبر الواتساب. كشف وعرض سعر مجاني." },
    { q: "ما هو المشروع المتكامل؟", a: "ندير كل شيء من التصميم إلى التسليم. أنت فقط تتسلم المفتاح." },
    { q: "ما هي العلامات التجارية التي تتعاملون معها؟", a: "Bosch و Grohe و Vitra و Knauf وغيرها. خيارات بديلة حسب رغبتك." },
    { q: "هل هناك أقساط؟", a: "نعم، حتى 12 قسطًا بالبطاقة الائتمانية. خيارات التحويل والنقد متاحة أيضًا." },
  ],
} as const;

export function FAQ() {
  const { lang } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const items = faqs[lang] ?? faqs.tr;

  const faqTitle = lang === "ar" ? "الأسئلة الشائعة" : lang === "ru" ? "Частые вопросы" : lang === "en" ? "Frequently Asked Questions" : "Sıkça Sorulan Sorular";

  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
            — {faqTitle} —
          </p>
          <h2 className="font-serif text-4xl font-semibold text-white sm:text-5xl">
            {faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-950/60 backdrop-blur">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02]"
                >
                  <span className="font-serif text-lg text-white">{item.q}</span>
                  <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={18} className="shrink-0 text-[#d4af37]" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

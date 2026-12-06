
import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from "lucide-react";

import { useFAQ } from "@/hooks/useContent";
import { client, contactLinks } from "@/config/client";

const fallbackFaqs = [
  {
    question: "ما هي الخدمات التي تقدمونها؟",
    answer:
      "نقدم خدمات تنفيذ مظلات السيارات والمنازل والسواتر والبرجولات والهناجر والمستودعات والساندوتش بانل ومظلات الخيزران، بالإضافة إلى أعمال الحدادة وترميمات المنازل.",
  },
  {
    question: "في أي مناطق تقدمون خدماتكم؟",
    answer:
      "نقدم خدماتنا في الرياض والخرج، ويمكنك التواصل معنا لتحديد إمكانية تنفيذ مشروعك في موقعك.",
  },
  {
    question: "هل يمكن تنفيذ المظلات والسواتر حسب المقاسات المطلوبة؟",
    answer:
      "نعم، يمكن مناقشة المقاسات والتصميم المناسب حسب طبيعة الموقع واحتياجاتك.",
  },
  {
    question: "هل تنفذون الهناجر والمستودعات والساندوتش بانل؟",
    answer:
      "نعم، نقدم خدمات تنفيذ الهياكل الحديدية والهناجر والمستودعات وأعمال الساندوتش بانل حسب متطلبات المشروع.",
  },
  {
    question: "كيف يمكنني طلب عرض سعر؟",
    answer:
      "يمكنك التواصل معنا عبر الهاتف أو واتساب وإرسال تفاصيل العمل والموقع والمقاسات المطلوبة، وسنتابع معك بخصوص طلبك.",
  },
  {
    question: "هل يمكن التواصل والاستفسار قبل بدء التنفيذ؟",
    answer:
      "بالتأكيد، يمكنك التواصل معنا والاستفسار عن الخدمات والتصاميم والخامات المتاحة قبل اتخاذ قرار تنفيذ المشروع.",
  },
];

export const FAQ = () => {
  const { faqs, loading } = useFAQ();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const displayFaqs = faqs.length > 0 ? faqs : fallbackFaqs;

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20 text-white md:py-28"
    >
      {/* لمسات لونية هادئة */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/10 blur-3xl" />

      <div className="container relative z-10 mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/60 px-5 py-2 text-sm font-bold text-[#D5A74B]">
            الأسئلة الشائعة
          </span>

          <h2 className="mb-5 text-3xl font-black leading-relaxed text-[#D5A74B] sm:text-4xl md:text-5xl">
            إجابات عن استفساراتك
          </h2>

          <p className="text-base leading-9 text-[#F0E7E4] sm:text-lg">
            تعرف على خدماتنا في المظلات والسواتر والبرجولات
            والهناجر وأعمال الحدادة وترميمات المنازل.
          </p>

          <div className="mx-auto mt-6 h-[1.5px] w-20 rounded-full bg-[#D5A74B]" />
        </div>

        {loading && faqs.length === 0 ? (
          <div className="flex min-h-40 items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D5A74B]/25 border-t-[#D5A74B]" />
          </div>
        ) : (
          <div className="space-y-4">
            {displayFaqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <article
                  key={index}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#D5A74B] bg-[#34272A] shadow-xl"
                      : "border-[#80535B]/50 bg-[#34272A]/75 hover:border-[#D5A74B]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-right sm:px-7"
                  >
                    <span
                      className={`text-base font-extrabold leading-8 transition-colors sm:text-lg ${
                        isOpen ? "text-[#D5A74B]" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isOpen
                          ? "border-[#D5A74B] bg-[#D5A74B] text-[#34272A]"
                          : "border-[#80535B] bg-[#542B35] text-[#D5A74B]"
                      }`}
                    >
                      {isOpen ? (
                        <ChevronUp size={19} strokeWidth={2} />
                      ) : (
                        <ChevronDown size={19} strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[#80535B]/40 px-5 pb-6 pt-4 sm:px-7">
                        <p className="text-sm leading-9 text-[#F0E7E4] sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* التواصل عبر الرقمين */}
        <div className="group relative mt-14">
          <div className="pointer-events-none absolute inset-0 -rotate-1 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
          <div className="pointer-events-none absolute inset-0 rotate-1 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />

          <div className="relative z-10 rounded-2xl border border-[#D5A74B]/30 bg-[#542B35] p-7 text-center shadow-xl sm:p-10">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D5A74B]/40 bg-[#34272A] text-[#D5A74B]">
              <MessageCircle size={25} strokeWidth={1.85} />
            </div>

            <h3 className="mb-3 text-xl font-extrabold text-[#D5A74B] sm:text-2xl">
              هل لديك استفسار آخر؟
            </h3>

            <p className="mb-6 text-sm leading-8 text-[#F0E7E4] sm:text-base">
              تواصل معنا عبر أي من رقمي واتساب، وسنسعد بخدمتك.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D5A74B] px-7 py-3.5 font-extrabold text-[#34272A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2BD72]"
              >
                <MessageCircle size={19} strokeWidth={2} />
                واتساب {client.phone}
              </a>

              <a
                href={contactLinks.whatsapp2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D5A74B] bg-transparent px-7 py-3.5 font-extrabold text-[#D5A74B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#34272A]"
              >
                <MessageCircle size={19} strokeWidth={2} />
                واتساب {client.phone2}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

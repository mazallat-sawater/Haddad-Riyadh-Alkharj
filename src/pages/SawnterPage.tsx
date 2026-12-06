
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { contactLinks, client } from "@/config/client";
import { useSEO } from "@/hooks/useSEO";
import { seoData } from "@/utils/seo/seoData";
import {
  Shield,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const sawnterImages = [
  "shutters/1.webp",
  "shutters/2.webp",
  "shutters/3.webp",
  "shutters/4.webp",
];

const sawnterTypes = [
  {
    title: "سواتر حديد",
    description:
      "سواتر بتصاميم عملية تساعد على توفير الخصوصية والحماية للمنازل والمنشآت.",
    image: sawnterImages[0],
  },
  {
    title: "سواتر خصوصية",
    description:
      "حلول مناسبة لحجب الرؤية وتوفير مساحة أكثر خصوصية وراحة في محيط المنزل.",
    image: sawnterImages[1],
  },
  {
    title: "سواتر شرائح",
    description:
      "تصاميم شرائح متنوعة تجمع بين المظهر الأنيق والخصوصية المناسبة للموقع.",
    image: sawnterImages[2],
  },
  {
    title: "سواتر مودرن",
    description:
      "تصاميم عصرية تناسب واجهات المنازل والأحواش والمساحات الخارجية.",
    image: sawnterImages[3],
  },
];

const SawnterPage = () => {
  const seoInfo = seoData.sawnter;

  useSEO({
    ...seoInfo,
    ogImage: publicImage("shutters/1.webp"),
  });

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F5F2] text-[#34272A]">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#542B35] via-[#542B35] to-[#34272A] pt-28 pb-20 md:pt-32 md:pb-24">
          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="text-right lg:col-span-6">
                <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-white/5 px-4 py-2 text-sm font-bold text-[#D5A74B]">
                  <Shield size={18} strokeWidth={1.85} />
                  <span>خدمات السواتر</span>
                </div>

                <h1 className="mb-6 text-3xl font-black leading-tight text-[#D5A74B] md:text-5xl">
                  تركيب سواتر في الرياض والخرج
                </h1>

                <p className="mb-8 max-w-2xl text-base leading-8 text-[#F0E7E4] md:text-lg">
                  نوفر حلول السواتر للمنازل والأحواش والمنشآت، بتصاميم متنوعة
                  تساعد على توفير الخصوصية والحماية وتكمل المظهر الخارجي للموقع
                  في الرياض والخرج.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={contactLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] px-6 py-3.5 font-bold text-[#34272A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C2953D]"
                  >
                    <MessageCircle size={20} strokeWidth={2} />
                    اطلب عرض سعر
                    <ArrowLeft size={18} strokeWidth={2} />
                  </a>

                  <a
                    href={contactLinks.phone}
                    className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#D5A74B] bg-transparent px-6 py-3.5 font-bold text-[#D5A74B] transition-all duration-200 hover:bg-[#D5A74B] hover:text-[#34272A]"
                  >
                    <Phone size={19} strokeWidth={2} />
                    اتصل بنا
                  </a>
                </div>
              </div>

              <div className="group relative flex justify-center lg:col-span-6">
                <div className="relative w-full max-w-[540px]">
                  <div className="pointer-events-none absolute inset-0 -rotate-2 scale-[1.02] rounded-2xl bg-[#D5A74B]/25 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 scale-[1.02] rounded-2xl bg-[#8A5360]/40 transition-transform duration-500 group-hover:rotate-0" />
                  <img
                    src={publicImage("shutters/1.webp")}
                    alt="تركيب سواتر في الرياض والخرج"
                    className="relative z-10 aspect-[4/3] w-full rounded-2xl border-[3px] border-[#F8F5F2] object-cover shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="border-t border-[#E8DDD8] bg-[#F8F5F2] px-5 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-3 inline-block rounded-lg border border-[#D5A74B]/50 bg-white px-4 py-1.5 text-sm font-bold text-[#542B35]">
              {client.shortName}
            </span>

            <h2 className="mb-5 text-2xl font-black text-[#542B35] md:text-3xl">
              سواتر تناسب احتياجات منزلك
            </h2>

            <p className="text-base leading-8 text-[#65565A]">
              تختلف احتياجات السواتر من موقع إلى آخر؛ لذلك نوفر خيارات متعددة
              من حيث التصميم والشكل، لتناسب الأحواش والمنازل والمنشآت في
              الرياض والخرج، مع الاهتمام بالخصوصية والمظهر النهائي.
            </p>

            <div className="mx-auto mt-6 h-[1.5px] w-20 rounded-full bg-[#D5A74B]" />
          </div>
        </section>

        {/* Sawnter Types */}
        <section className="border-t border-[#E8DDD8] bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-12 text-center">
              <span className="mb-3 inline-block rounded-lg border border-[#D5A74B]/50 bg-[#F8F5F2] px-4 py-1.5 text-sm font-bold text-[#542B35]">
                أنواع السواتر
              </span>

              <h2 className="text-2xl font-black text-[#542B35] md:text-3xl">
                خيارات متنوعة من السواتر
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#65565A]">
                تعرف على نماذج السواتر التي نقدمها، واختر التصميم المناسب
                لطبيعة موقعك واحتياجك.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {sawnterTypes.map((item) => (
                <div key={item.title} className="group relative flex flex-col">
                  <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#8A5360]/15 transition-transform duration-500 group-hover:rotate-0" />

                  <article className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#E8DDD8] bg-[#F8F5F2] text-right shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]">
                    <div className="p-3">
                      <div className="aspect-[4/3] overflow-hidden rounded-xl border-2 border-white">
                        <img
                          src={publicImage(item.image)}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 pt-2">
                      <div className="mb-3 flex items-center gap-2">
                        <Shield
                          className="shrink-0 text-[#D5A74B]"
                          size={20}
                          strokeWidth={1.85}
                        />
                        <h3 className="text-lg font-extrabold text-[#542B35]">
                          {item.title}
                        </h3>
                      </div>

                      <p className="flex-1 text-sm leading-7 text-[#65565A]">
                        {item.description}
                      </p>

                      <a
                        href={contactLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 border-t border-[#E8DDD8] pt-4 text-sm font-bold text-[#542B35] transition hover:text-[#D5A74B]"
                      >
                        استفسر عن هذا النوع
                        <ArrowLeft size={17} strokeWidth={2} />
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-[#E8DDD8] bg-[#F8F5F2] px-5 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="text-right">
                <span className="mb-3 inline-block rounded-lg border border-[#D5A74B]/50 bg-white px-4 py-1.5 text-sm font-bold text-[#542B35]">
                  لماذا تختارنا؟
                </span>

                <h2 className="mb-6 text-2xl font-black leading-relaxed text-[#542B35] md:text-3xl">
                  نهتم بتفاصيل تنفيذ السواتر بما يناسب موقعك
                </h2>

                <p className="mb-7 leading-8 text-[#65565A]">
                  نحرص على اختيار التصميم المناسب لطبيعة المكان، مع الاهتمام
                  بالتنسيق والمظهر النهائي وتلبية متطلبات العميل.
                </p>

                <ul className="space-y-4">
                  {[
                    "خيارات متنوعة من تصاميم السواتر",
                    "حلول مناسبة للمنازل والأحواش والمنشآت",
                    "الاهتمام بالتفاصيل والمظهر النهائي",
                    "خدمة العملاء في الرياض والخرج",
                  ].map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[#65565A]"
                    >
                      <CheckCircle2
                        className="mt-1 shrink-0 text-[#D5A74B]"
                        size={20}
                        strokeWidth={1.85}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="group relative mx-auto w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#8A5360]/20 transition-transform duration-500 group-hover:rotate-0" />
                <div className="relative z-10 overflow-hidden rounded-2xl border-[3px] border-white shadow-xl">
                  <img
                    src={publicImage("shutters/4.webp")}
                    alt="نماذج تنفيذ السواتر"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="relative overflow-hidden border-t border-[#6D4650] bg-gradient-to-br from-[#542B35] to-[#34272A] px-5 py-16 text-center text-white md:py-20">
          <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#D5A74B]/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#8A5360]/30 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="mb-5 text-2xl font-black text-[#D5A74B] md:text-3xl">
              هل تبحث عن تركيب سواتر في الرياض والخرج؟
            </h2>

            <p className="mb-8 leading-8 text-[#F0E7E4]">
              تواصل مع {client.shortName} للاستفسار عن خيارات السواتر
              وطلب عرض سعر يناسب احتياجك.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] px-7 py-3.5 font-bold text-[#34272A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C2953D]"
              >
                <MessageCircle size={20} strokeWidth={2} />
                واتساب الرقم الأول
              </a>

              <a
                href={contactLinks.whatsapp2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#D5A74B] bg-transparent px-7 py-3.5 font-bold text-[#D5A74B] transition-all duration-200 hover:bg-[#D5A74B] hover:text-[#34272A]"
              >
                <MessageCircle size={20} strokeWidth={2} />
                واتساب الرقم الثاني
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#F0E7E4]">
              <a
                href={contactLinks.phone}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#D5A74B]"
                dir="ltr"
              >
                <Phone size={17} className="text-[#D5A74B]" />
                {client.phone}
              </a>

              <a
                href={contactLinks.phone2}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#D5A74B]"
                dir="ltr"
              >
                <Phone size={17} className="text-[#D5A74B]" />
                {client.phone2}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SawnterPage;

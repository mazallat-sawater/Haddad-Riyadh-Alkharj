
import { Phone, MessageCircle, ArrowLeft, Sparkles } from "lucide-react";
import { contactLinks, client } from "@/config/client";
import { useContent } from "@/hooks/useContent";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const Hero = () => {
  const { value: heroTitle } = useContent("hero_title");
  const { value: heroSubtitle } = useContent("hero_subtitle");
  const { value: heroParagraph1 } = useContent("hero_paragraph1");
  const { value: heroParagraph2 } = useContent("hero_paragraph2");
  const { value: heroBackgroundImage } = useContent("hero_background_image");

  const backgroundImage =
    heroBackgroundImage || publicImage("/hero1/w.webp");

  return (
    <section
      id="home"
      dir="rtl"
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#34272A] pt-28 pb-20 sm:min-h-[720px] md:min-h-[760px] md:pt-32"
    >
      {/* صورة الخلفية */}
      <div className="absolute inset-0 -z-20">
        <img
          src={backgroundImage}
          alt="أعمال المظلات والسواتر والحدادة في الرياض والخرج"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </div>

      {/* طبقة شفافة خفيفة */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#34272A]/65 via-[#542B35]/25 to-[#34272A]/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#34272A]/50 via-transparent to-transparent" />

      {/* عناصر زخرفية */}
      <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#D5A74B]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-96 w-96 rounded-full bg-[#542B35]/30 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-4xl text-right">
          {/* العبارة التعريفية */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D5A74B]/50 bg-[#34272A]/35 px-5 py-2.5 shadow-lg backdrop-blur-md">
            <Sparkles size={17} className="text-[#D5A74B]" />
            <span className="text-sm font-bold text-[#F0D69D] sm:text-base">
              {heroSubtitle || client.hero.subtitle}
            </span>
          </div>

          {/* العنوان الرئيسي */}
          <h1 className="mb-7 max-w-4xl text-3xl font-black leading-[1.55] text-white drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.4]">
            {heroTitle || client.hero.title}
          </h1>

          {/* الوصف */}
          <p className="mb-5 max-w-3xl text-base font-medium leading-9 text-white drop-shadow sm:text-lg md:text-xl">
            {heroParagraph1 || client.hero.paragraph1}
          </p>

          {(heroParagraph2 || client.hero.paragraph2) && (
            <p className="mb-8 max-w-2xl text-sm leading-8 text-white/90 drop-shadow sm:text-base">
              {heroParagraph2 || client.hero.paragraph2}
            </p>
          )}

          {/* أزرار التواصل */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-[#D5A74B] px-6 py-4 text-sm font-extrabold text-[#34272A] shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E4BD70] sm:px-8 sm:text-base"
            >
              <MessageCircle size={20} />
              اطلب عرض سعر
              <ArrowLeft size={17} />
            </a>

            <a
              href={contactLinks.phone}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg border-2 border-white/80 bg-white/10 px-6 py-3.5 text-sm font-bold text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] sm:px-8 sm:text-base"
            >
              <Phone size={19} />
              اتصل بنا
            </a>
          </div>

          {/* مناطق الخدمة */}
          <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#34272A]/35 px-4 py-2.5 text-sm text-white/90 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#D5A74B] shadow-[0_0_10px_#D5A74B]" />
            نخدم الرياض والخرج
          </div>
        </div>
      </div>

      {/* الخط الذهبي السفلي */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-l from-transparent via-[#D5A74B] to-transparent opacity-90" />
    </section>
  );
};


import {
  ShieldCheck,
  Clock,
  Award,
  Headphones,
  CalendarCheck,
  Wallet,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "جودة التنفيذ",
    description:
      "نهتم بجودة الخامات ودقة تنفيذ المظلات والسواتر والأعمال الحديدية للحصول على نتائج عملية ومتينة.",
  },
  {
    icon: Clock,
    title: "سرعة الإنجاز",
    description:
      "نحرص على تنظيم مراحل العمل وإنجاز المشاريع بكفاءة مع مراعاة طبيعة كل موقع ومتطلباته.",
  },
  {
    icon: Award,
    title: "عناية بالتفاصيل",
    description:
      "نهتم بالمقاسات والتصاميم والتشطيبات النهائية لتقديم أعمال متناسقة ومظهر أنيق.",
  },
  {
    icon: Headphones,
    title: "اهتمام بالعميل",
    description:
      "نستمع إلى احتياجات العميل ونساعده في اختيار الحل المناسب للمظلات والسواتر وأعمال الحدادة.",
  },
  {
    icon: CalendarCheck,
    title: "تنظيم العمل",
    description:
      "نعمل على ترتيب مراحل التنفيذ والتنسيق مع العميل قبل البدء لضمان وضوح متطلبات المشروع.",
  },
  {
    icon: Wallet,
    title: "أسعار مناسبة",
    description:
      "نوفر حلولاً متنوعة تناسب طبيعة المشروع والميزانية، مع مراعاة جودة الخامات والتنفيذ.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20 text-white md:py-28"
    >
      {/* اللمسات اللونية */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        {/* عنوان القسم */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/70 px-5 py-2 text-sm font-bold text-[#D5A74B]">
            <span className="h-2 w-2 rounded-full bg-[#D5A74B]" />
            لماذا تختارنا؟
          </span>

          <h2 className="mb-5 text-3xl font-black leading-relaxed text-[#D5A74B] sm:text-4xl md:text-5xl">
            جودة واهتمام في كل تفاصيل العمل
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-9 text-[#F8F5F2] sm:text-lg">
            نقدم خدمات المظلات والسواتر والبرجولات والهناجر
            وأعمال الحدادة والترميم في الرياض والخرج،
            مع الاهتمام بجودة التنفيذ واحتياجات كل عميل.
          </p>

          <div className="mx-auto mt-6 h-[1.5px] w-20 rounded-full bg-[#D5A74B]" />
        </div>

        {/* مميزات العمل */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative flex flex-col"
              >
                <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />

                <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#D5A74B]/10 transition-transform duration-500 group-hover:rotate-0" />

                <article className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#8A5360]/60 bg-[#34272A]/95 p-7 text-right shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#8A5360] bg-[#542B35] text-[#D5A74B] transition-colors group-hover:border-[#D5A74B]">
                    <Icon size={25} strokeWidth={1.85} />
                  </div>

                  <h3 className="mb-3 text-xl font-extrabold text-[#D5A74B]">
                    {feature.title}
                  </h3>

                  <p className="flex-1 text-sm leading-8 text-[#F8F5F2]">
                    {feature.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#8A5360]/50 pt-4 text-xs font-bold text-[#D5A74B]">
                    <CheckCircle2 size={15} strokeWidth={1.85} />
                    <span>حداد مظلات وسواتر الرياض والخرج</span>
                  </div>

                  <span className="pointer-events-none absolute -bottom-6 -left-2 text-7xl font-black text-[#D5A74B]/[0.06]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// دعم الاستيرادات القديمة
export const WhyChoose = WhyChooseUs;

export default WhyChooseUs;

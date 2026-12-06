
import {
  Award,
  ShieldCheck,
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { client } from "@/config/client";

const features = [
  {
    icon: ShieldCheck,
    title: "جودة التنفيذ",
    description: "الاهتمام بجودة العمل والخامات والتشطيبات النهائية.",
  },
  {
    icon: Award,
    title: "عناية بالتفاصيل",
    description: "تنفيذ الأعمال بعناية بما يناسب طبيعة كل موقع واحتياجاته.",
  },
  {
    icon: Clock,
    title: "تنظيم العمل",
    description: "التنسيق مع العميل ومتابعة مراحل التنفيذ.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20 text-white md:py-28"
    >
      {/* لمسات لونية متناسقة مع هوية الموقع */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* الصورة */}
          <div className="group relative mx-auto w-full max-w-[570px]">
            <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />

            <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#D5A74B]/15 transition-transform duration-500 group-hover:rotate-0" />

            <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-2xl border-[3px] border-[#D5A74B] bg-[#34272A] shadow-xl">
              <img
                src={`${import.meta.env.BASE_URL}about/1.webp`}
                alt={`أعمال ${client.companyName} في المظلات والسواتر والحدادة`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#34272A]/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-lg border border-[#8A5360] bg-[#34272A]/95 px-5 py-4 shadow-md backdrop-blur-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8A5360] bg-[#542B35] text-[#D5A74B]">
                  <Sparkles size={21} strokeWidth={1.85} />
                </span>

                <div>
                  <p className="font-extrabold text-white">
                    {client.shortName}
                  </p>

                  <p className="mt-1 text-xs font-semibold text-[#D5A74B]">
                    للمظلات والسواتر وأعمال الحدادة
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* محتوى القسم */}
          <div className="text-right">
            <span className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/80 px-5 py-2 text-sm font-bold text-[#D5A74B]">
              <span className="h-2 w-2 rounded-full bg-[#D5A74B]" />
              من نحن
            </span>

            <h2 className="mb-6 text-3xl font-black leading-relaxed text-[#D5A74B] sm:text-4xl md:text-5xl">
              {client.companyName}
            </h2>

            <p className="mb-5 text-lg font-bold leading-9 text-white">
              {client.tagline}
            </p>

            <p className="mb-8 text-base leading-9 text-[#F8F5F2]">
              {client.description}
            </p>

            {/* مميزات العمل */}
            <div className="mb-8 space-y-5">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#8A5360] bg-[#34272A] text-[#D5A74B] transition-colors hover:border-[#D5A74B]">
                      <Icon size={21} strokeWidth={1.85} />
                    </div>

                    <div>
                      <h3 className="mb-1 font-extrabold text-white">
                        {feature.title}
                      </h3>

                      <p className="text-sm leading-7 text-[#F8F5F2]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* نطاق الخدمة */}
            <div className="flex items-center gap-3 border-t border-[#8A5360]/60 pt-6">
              <MapPin
                className="shrink-0 text-[#D5A74B]"
                size={22}
                strokeWidth={1.85}
              />

              <div>
                <p className="font-extrabold text-[#D5A74B]">
                  نطاق خدماتنا
                </p>

                <p className="mt-1 text-sm text-[#F8F5F2]">
                  {client.city}
                </p>
              </div>

              <CheckCircle2
                className="mr-auto text-[#D5A74B]"
                size={20}
                strokeWidth={1.85}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { client, contactLinks } from "@/config/client";
import {
  Phone,
  MessageCircle,
  Shield,
  Clock,
  Award,
  TrendingUp,
  CheckCircle2,
  ArrowLeft,
  Hammer,
  Building2,
  Layers,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const services = [
  {
    title: "ترميم المنازل",
    description:
      "تنفيذ أعمال ترميم المنازل ومعالجة الملاحظات بما يساعد على تحسين حالة المبنى.",
    icon: Building2,
  },
  {
    title: "الصيانة والإصلاح",
    description:
      "أعمال صيانة وإصلاح للمنازل والمباني حسب حالة الموقع والاحتياج.",
    icon: Hammer,
  },
  {
    title: "تحسين وتجديد المباني",
    description:
      "تجديد أجزاء المنزل وتحسين مظهرها بما يتناسب مع رغبة العميل وطبيعة المكان.",
    icon: Layers,
  },
  {
    title: "ترميم المرافق",
    description:
      "تنفيذ أعمال الترميم للمرافق والمساحات المختلفة داخل المنزل.",
    icon: Shield,
  },
];

const detailedServices = [
  {
    title: "ترميم المنازل",
    description:
      "تنفيذ أعمال ترميم المنازل في الرياض والخرج، مع مراعاة حالة المبنى واحتياجاته للوصول إلى نتيجة مناسبة.",
    image: "/doors1/2.webp",
    points: [
      "معاينة احتياجات المنزل وتحديد الأعمال المطلوبة.",
      "تنفيذ أعمال الترميم حسب طبيعة الموقع.",
      "الاهتمام بجودة التنفيذ والتفاصيل.",
    ],
  },
  {
    title: "الصيانة والإصلاح",
    description:
      "أعمال صيانة وإصلاح للمنازل والمباني في الرياض والخرج، وفق طبيعة المشكلة ومتطلبات العميل.",
    image: "/doors1/3.webp",
    points: [
      "تحديد الأعمال المطلوبة قبل التنفيذ.",
      "معالجة الملاحظات حسب حالة الموقع.",
      "تنفيذ الأعمال بعناية وتنظيم.",
    ],
  },
  {
    title: "تجديد وتحسين المباني",
    description:
      "تجديد وتحسين أجزاء المنزل والمباني بما يتناسب مع احتياجات الاستخدام والمظهر المطلوب.",
    image: "/doors1/4.webp",
    points: [
      "حلول متنوعة لتحسين المساحات.",
      "مراعاة طبيعة المبنى واحتياجاته.",
      "تنفيذ يتناسب مع تفاصيل المشروع.",
    ],
  },
];

const features = [
  {
    icon: Shield,
    title: "جودة التنفيذ",
    description: "الاهتمام بجودة الأعمال ودقة التنفيذ.",
  },
  {
    icon: Award,
    title: "عناية بالتفاصيل",
    description: "تنفيذ الأعمال بعناية بما يناسب طبيعة كل منزل.",
  },
  {
    icon: Clock,
    title: "تنظيم العمل",
    description: "التنسيق مع العميل ومتابعة مراحل التنفيذ.",
  },
  {
    icon: TrendingUp,
    title: "أسعار مناسبة",
    description: "حلول تناسب احتياجات المشروع والميزانية.",
  },
];

const DoorsPage = () => {
  useSEO({
    title: "ترميم منازل الرياض والخرج | حداد مظلات وسواتر",
    description:
      "حداد مظلات وسواتر الرياض والخرج يقدم خدمات ترميم المنازل والصيانة والإصلاح وتجديد المباني، مع الاهتمام بجودة التنفيذ وتفاصيل العمل.",
    keywords: [
      "ترميم منازل الرياض",
      "ترميم منازل الخرج",
      "مقاول ترميم منازل",
      "صيانة منازل الرياض",
      "إصلاح وترميم المباني",
      "تجديد المنازل",
      "ترميمات المنازل الرياض والخرج",
    ],
    canonical: "/doors-detail",
    ogImage: publicImage("/doors1/1.webp"),
  });

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-b from-[#542B35] to-[#34272A] text-white"
    >
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] pb-24 pt-32">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 animate-fade-in-up lg:grid-cols-12">
            <div className="text-right lg:col-span-6">
              <span className="mb-5 inline-block rounded-full border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-semibold text-[#D5A74B]">
                نخدم {client.city}
              </span>

              <h1 className="mb-6 text-4xl font-black leading-tight text-[#D5A74B] md:text-5xl lg:text-6xl">
                ترميم منازل الرياض والخرج
                <span className="mt-2 block text-white">
                  عناية بالتفاصيل وجودة في التنفيذ
                </span>
              </h1>

              <p className="mb-8 text-lg leading-relaxed text-[#F0E7E4] md:text-xl">
                تقدم {client.companyName} خدمات ترميم وصيانة المنازل وتجديد
                المباني في الرياض والخرج، مع الاهتمام باحتياجات كل مشروع
                وطبيعة الموقع.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="gap-3 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] px-7 py-6 text-base font-bold text-[#34272A] shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C2953D] md:text-lg"
                  asChild
                >
                  <a
                    href={contactLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" strokeWidth={2} />
                    واتساب الرقم الأول
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="gap-3 rounded-lg border-[1.5px] border-[#D5A74B] bg-transparent px-7 py-6 text-base font-bold text-[#D5A74B] shadow-xl transition-all duration-200 hover:bg-[#D5A74B] hover:text-[#34272A] md:text-lg"
                  asChild
                >
                  <a href={contactLinks.phone}>
                    <Phone className="h-5 w-5" strokeWidth={2} />
                    اتصل الآن
                  </a>
                </Button>
              </div>
            </div>

            <div className="group relative flex justify-center lg:col-span-6">
              <div className="relative w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 scale-[1.02] -rotate-2 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-2 scale-[1.02] rounded-2xl bg-[#D5A74B]/15 transition-transform duration-500 group-hover:rotate-0" />

                <img
                  src={publicImage("/doors1/1.webp")}
                  alt={`ترميم المنازل في الرياض والخرج - ${client.shortName}`}
                  width={900}
                  height={675}
                  fetchPriority="high"
                  className="relative z-10 aspect-[4/3] w-full rounded-2xl border-[3px] border-white object-cover shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* لماذا تختارنا */}
      <section className="border-t border-[#80535B]/40 bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 animate-fade-in-up text-center">
            <h2 className="mb-4 text-3xl font-black text-[#D5A74B] md:text-5xl">
              لماذا تختارنا؟
            </h2>
            <div className="mx-auto h-[1.5px] w-24 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group relative flex animate-fade-in-up flex-col"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#8A5360]/25 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#D5A74B]/10 transition-transform duration-500 group-hover:rotate-0" />

                  <Card className="relative z-10 h-full rounded-2xl border border-[#80535B]/60 bg-[#3F2B30]/95 p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#80535B] bg-[#542B35]">
                      <Icon
                        className="h-7 w-7 text-[#D5A74B]"
                        strokeWidth={1.85}
                      />
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-[#D5A74B]">
                      {feature.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#F0E7E4]">
                      {feature.description}
                    </p>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* خدماتنا المتخصصة */}
      <section className="border-t border-[#80535B]/40 bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 animate-fade-in-up text-center">
            <h2 className="mb-4 text-3xl font-black text-[#D5A74B] md:text-5xl">
              خدمات ترميم وصيانة المنازل
            </h2>

            <p className="mx-auto max-w-2xl text-lg text-[#F0E7E4] md:text-xl">
              نقدم خدمات متنوعة لترميم المنازل وصيانة المباني وتجديدها في
              الرياض والخرج، بما يتناسب مع طبيعة كل مشروع.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="group relative flex animate-fade-in-up flex-col"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#8A5360]/25 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#D5A74B]/10 transition-transform duration-500 group-hover:rotate-0" />

                  <Card className="relative z-10 h-full overflow-hidden rounded-2xl border border-[#80535B]/60 bg-[#3F2B30]/95 p-8 text-right shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#80535B] bg-[#542B35]">
                      <Icon className="h-6 w-6 text-[#D5A74B]" strokeWidth={1.85} />
                    </div>

                    <h3 className="mb-3 text-2xl font-bold text-[#D5A74B]">
                      {service.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#F0E7E4] md:text-base">
                      {service.description}
                    </p>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* تفاصيل خدماتنا */}
      <section className="border-t border-[#80535B]/40 bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 animate-fade-in-up text-center">
            <h2 className="mb-4 text-3xl font-black text-[#D5A74B] md:text-5xl">
              تفاصيل أعمال الترميم والصيانة
            </h2>
            <div className="mx-auto h-[1.5px] w-24 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="space-y-10">
            {detailedServices.map((service, index) => (
              <div
                key={index}
                className="group relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="pointer-events-none absolute inset-0 -rotate-1 rounded-2xl bg-[#8A5360]/25 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-1 rounded-2xl bg-[#D5A74B]/10 transition-transform duration-500 group-hover:rotate-0" />

                <Card className="relative z-10 overflow-hidden rounded-2xl border border-[#80535B]/60 bg-[#3F2B30]/95 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#D5A74B]">
                  <div className="flex flex-col md:flex-row">
                    <div className="flex items-center justify-center overflow-hidden p-4 md:w-1/2 md:p-6">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-[3px] border-white shadow-lg">
                        <img
                          src={publicImage(service.image)}
                          alt={`${service.title} في الرياض والخرج - ${client.shortName}`}
                          loading="lazy"
                          width={800}
                          height={600}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#34272A]/65 to-transparent" />

                        <div className="absolute bottom-4 right-4 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/95 px-4 py-1.5">
                          <span className="font-bold text-[#D5A74B]">
                            {index + 1}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center p-8 text-right md:w-1/2 md:p-12">
                      <h3 className="mb-4 text-2xl font-bold text-[#D5A74B] md:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mb-6 text-base leading-relaxed text-[#F0E7E4] md:text-lg">
                        {service.description}
                      </p>

                      <div className="space-y-3">
                        {service.points.map((point, pointIndex) => (
                          <div key={pointIndex} className="flex items-start gap-3">
                            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#D5A74B]" />
                            <p className="text-sm leading-7 text-[#F0E7E4]">
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* تواصل معنا */}
      <section className="relative overflow-hidden border-t border-[#80535B]/40 bg-gradient-to-b from-[#542B35] to-[#34272A] py-24">
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#8A5360]/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl animate-fade-in-up text-center">
            <h2 className="mb-6 text-3xl font-black text-[#D5A74B] md:text-5xl">
              هل تحتاج إلى ترميم منزلك في الرياض والخرج؟
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-[#F0E7E4] md:text-xl">
              تواصل معنا الآن للاستفسار عن خدمات الترميم والصيانة والحصول على
              عرض سعر يناسب احتياجات منزلك.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="gap-3 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] px-9 py-6 text-base font-bold text-[#34272A] shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C2953D] md:text-lg"
                asChild
              >
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" strokeWidth={2} />
                  واتساب الرقم الأول
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="gap-3 rounded-lg border-[1.5px] border-[#D5A74B] bg-transparent px-9 py-6 text-base font-bold text-[#D5A74B] shadow-xl transition-all duration-200 hover:bg-[#D5A74B] hover:text-[#34272A] md:text-lg"
                asChild
              >
                <a
                  href={contactLinks.whatsapp2}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" strokeWidth={2} />
                  واتساب الرقم الثاني
                </a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#F0E7E4]">
              <a
                href={contactLinks.phone}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#D5A74B]"
                dir="ltr"
              >
                <Phone className="h-4 w-4 text-[#D5A74B]" />
                {client.phone}
              </a>

              <a
                href={contactLinks.phone2}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#D5A74B]"
                dir="ltr"
              >
                <Phone className="h-4 w-4 text-[#D5A74B]" />
                {client.phone2}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DoorsPage;

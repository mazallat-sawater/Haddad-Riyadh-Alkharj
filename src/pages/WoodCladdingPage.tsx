
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { contactLinks, client } from "@/config/client";
import {
  Phone,
  MessageCircle,
  Shield,
  Clock,
  Award,
  CheckCircle2,
  Wrench,
  ChevronLeft,
  Ruler,
  Palette,
  ArrowLeft,
  Trees,
  Home,
  Sparkles,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useState } from "react";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const images = [
  "Pergolas1/1.webp",
  "Pergolas1/2.webp",
  "Pergolas1/3.webp",
  "Pergolas1/4.webp",
];

const faqs = [
  {
    question: "ما أنواع البرجولات التي يمكن تنفيذها؟",
    answer:
      "نوفر تصاميم متنوعة من البرجولات، ويمكن اختيار الشكل والخامة المناسبة حسب مساحة الموقع وطبيعة الاستخدام.",
  },
  {
    question: "هل يمكن تنفيذ برجولة حسب مقاسات الموقع؟",
    answer:
      "نعم، يمكن تنفيذ البرجولات بمقاسات وتصاميم تناسب المساحة المتوفرة واحتياجات العميل.",
  },
  {
    question: "هل يمكن تركيب برجولات للحدائق والأحواش؟",
    answer:
      "نعم، يمكن تنفيذ برجولات للحدائق والأحواش والجلسات الخارجية والمداخل، مع مراعاة طبيعة الموقع.",
  },
  {
    question: "كيف أحصل على عرض سعر؟",
    answer:
      "تواصل معنا عبر الهاتف أو واتساب، وأرسل تفاصيل الموقع والمساحة والتصميم المطلوب للحصول على عرض سعر مناسب.",
  },
  {
    question: "هل تقدمون الخدمة في الدمام فقط؟",
    answer:
      "نخدم الدمام والمنطقة الشرقية، ويمكنك التواصل معنا للاستفسار عن إمكانية تنفيذ المشروع في موقعك.",
  },
];

const pergolaTypes = [
  {
    title: "برجولات مودرن",
    description:
      "تصاميم عصرية بخطوط بسيطة وأشكال أنيقة تناسب الفلل والمنازل والمساحات الخارجية.",
    image: images[0],
    icon: Sparkles,
  },
  {
    title: "برجولات الحدائق",
    description:
      "حلول مناسبة للحدائق والجلسات الخارجية لتوفير مساحة مظللة ومريحة.",
    image: images[1],
    icon: Trees,
  },
  {
    title: "برجولات الجلسات",
    description:
      "تصاميم عملية للجلسات والأحواش والاستراحات مع إمكانية اختيار المقاسات المناسبة.",
    image: images[2],
    icon: Home,
  },
  {
    title: "برجولات مخصصة",
    description:
      "تنفيذ تصاميم حسب مساحة الموقع ورغبة العميل وطبيعة المشروع.",
    image: images[3],
    icon: Palette,
  },
];

const features = [
  {
    icon: Award,
    title: "تصاميم متنوعة",
    description:
      "خيارات متعددة تناسب المنازل والفلل والحدائق والجلسات الخارجية.",
  },
  {
    icon: Shield,
    title: "تنفيذ باهتمام",
    description:
      "الاهتمام بالتفاصيل وجودة التشطيب بما يناسب طبيعة كل مشروع.",
  },
  {
    icon: Ruler,
    title: "مقاسات مناسبة",
    description:
      "اختيار أبعاد البرجولة بما يتناسب مع مساحة الموقع.",
  },
  {
    icon: Clock,
    title: "تنظيم العمل",
    description:
      "تنسيق مراحل التنفيذ ومتابعة العمل حتى اكتمال المشروع.",
  },
];

const installationSteps = [
  {
    step: "01",
    title: "التواصل والاستشارة",
    description: "التعرف على احتياجاتك ونوع البرجولة المطلوبة.",
  },
  {
    step: "02",
    title: "معاينة المساحة",
    description: "تحديد المقاسات وطبيعة الموقع ومتطلبات التنفيذ.",
  },
  {
    step: "03",
    title: "اختيار التصميم",
    description: "تحديد الشكل والخامة والتفاصيل المناسبة للمشروع.",
  },
  {
    step: "04",
    title: "التنفيذ والتركيب",
    description: "تنفيذ البرجولة وتركيبها وفق التصميم المتفق عليه.",
  },
];

const PergolasPage = () => {
  const [activeTab, setActiveTab] = useState("services");

 
useSEO({
  title: "تركيب برجولات في الرياض والخرج | حداد مظلات وسواتر",
  description:
    "حداد مظلات وسواتر الرياض والخرج لتنفيذ وتركيب البرجولات بتصاميم متنوعة للحدائق والفلل والجلسات الخارجية. تواصل معنا لطلب الخدمة.",
  keywords: [
    "برجولات الرياض",
    "برجولات الخرج",
    "تركيب برجولات",
    "مظلات برجولات",
    "برجولات حدائق",
    "برجولات فلل",
    "برجولات جلسات خارجية",
    "حداد مظلات وسواتر الرياض والخرج",
  ],

    ogImage: publicImage(images[0]),
    ogType: "website",
    preloadImages: [publicImage(images[0])],
    preconnect: [
      "https://fonts.googleapis.com",
      "https://fonts.gstatic.com",
    ],
  });

  const tabs = [
    { id: "services", label: "خدماتنا" },
    { id: "types", label: "أنواع البرجولات" },
    { id: "steps", label: "خطوات التنفيذ" },
    { id: "faq", label: "الأسئلة الشائعة" },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F5F2] text-[#34272A]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] pt-32 pb-24">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 animate-fade-in-up">
            <div className="text-right lg:col-span-6">
              <nav
                className="mb-6 flex items-center gap-2 text-sm text-[#F8F5F2]/75"
                aria-label="breadcrumb"
              >
                <a
                  href={import.meta.env.BASE_URL}
                  className="transition-colors hover:text-[#D5A74B]"
                >
                  الرئيسية
                </a>
                <ChevronLeft className="h-4 w-4 text-[#D5A74B]" />
                <span className="font-semibold text-[#D5A74B]">
                  البرجولات
                </span>
              </nav>

              <div className="mb-6 inline-block rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/85 px-5 py-2">
                <span className="font-bold text-[#D5A74B]">
                  أضواء الشرقية للمظلات والسواتر
                </span>
              </div>

              <h1 className="mb-6 text-4xl font-black leading-tight text-[#D5A74B] md:text-5xl lg:text-6xl">
                تركيب برجولات في الدمام
                <span className="mt-2 block text-[#F8F5F2]">
                  تصاميم تناسب مساحتك
                </span>
              </h1>

              <p className="mb-8 text-lg leading-relaxed text-[#F8F5F2]/85 md:text-xl">
                نقدم خدمات تصميم وتنفيذ البرجولات للحدائق والفلل والجلسات
                الخارجية في الدمام والمنطقة الشرقية، بتصاميم متنوعة تناسب
                احتياجاتك وطبيعة موقعك.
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
                    aria-label="تواصل عبر واتساب لطلب تركيب برجولة"
                  >
                    <MessageCircle className="h-5 w-5" />
                    تواصل عبر واتساب
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="gap-3 rounded-lg border-[1.5px] border-[#D5A74B] bg-transparent px-7 py-6 text-base font-bold text-[#D5A74B] shadow-xl transition-all duration-200 hover:bg-[#D5A74B] hover:text-[#34272A] md:text-lg"
                  asChild
                >
                  <a href={contactLinks.phone}>
                    <Phone className="h-5 w-5" />
                    اتصل الآن
                  </a>
                </Button>
              </div>
            </div>

            <div className="group relative flex justify-center lg:col-span-6">
              <div className="relative w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 scale-[1.02] -rotate-2 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 scale-[1.02] rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                <img
                  src={publicImage(images[0])}
                  alt="تصميم برجولة من أعمال أضواء الشرقية في الدمام"
                  className="relative z-10 aspect-[4/3] w-full rounded-2xl border-[3px] border-[#F8F5F2] object-cover shadow-xl"
                  fetchPriority="high"
                  width={800}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-y border-[#E8DDD8] bg-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
                className={`rounded-lg border px-6 py-3 font-bold transition-all duration-200 ${
                  activeTab === tab.id
                    ? "border-[#D5A74B] bg-[#542B35] text-[#F8F5F2] shadow-md"
                    : "border-[#E8DDD8] bg-[#F8F5F2] text-[#65565A] hover:border-[#D5A74B] hover:text-[#542B35]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      {activeTab === "services" && (
        <>
          <section className="bg-[#F8F5F2] py-20">
            <div className="container mx-auto px-4">
              <div className="mb-16 text-center">
                <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
                  لماذا تختار أضواء الشرقية؟
                </h2>
                <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#65565A] md:text-lg">
                  نهتم بتقديم تصاميم برجولات تجمع بين المظهر الأنيق
                  والاستخدام العملي، مع مراعاة تفاصيل كل مشروع.
                </p>
                <div className="mx-auto mt-6 h-[2px] w-24 rounded-full bg-[#D5A74B]" />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <Card
                      key={index}
                      className="group h-full rounded-2xl border border-[#E8DDD8] bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]/70 hover:shadow-xl"
                    >
                      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8DDD8] bg-[#F8F5F2] transition-colors duration-300 group-hover:border-[#542B35] group-hover:bg-[#542B35]">
                        <Icon className="h-8 w-8 text-[#D5A74B]" />
                      </div>
                      <h3 className="mb-3 text-xl font-bold text-[#542B35]">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#65565A]">
                        {feature.description}
                      </p>
                    </Card>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="border-y border-[#E8DDD8]/70 bg-white py-20">
            <div className="container mx-auto px-4">
              <div className="mb-16 text-center">
                <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
                  تصاميم البرجولات
                </h2>
                <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#65565A]">
                  خيارات متنوعة لتنفيذ برجولات تناسب الحدائق والفلل
                  والجلسات الخارجية.
                </p>
                <div className="mx-auto mt-6 h-[2px] w-24 rounded-full bg-[#D5A74B]" />
              </div>

              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
                {pergolaTypes.map((type, index) => (
                  <Card
                    key={index}
                    className="group overflow-hidden rounded-2xl border border-[#E8DDD8] bg-[#F8F5F2] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B] hover:shadow-xl"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={publicImage(type.image)}
                        alt={type.title}
                        loading="lazy"
                        width={600}
                        height={450}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#34272A]/50 to-transparent" />
                      <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D5A74B]/60 bg-[#542B35]/95">
                        <type.icon className="h-5 w-5 text-[#D5A74B]" />
                      </div>
                    </div>

                    <div className="p-6 text-right">
                      <h3 className="mb-3 text-xl font-bold text-[#542B35]">
                        {type.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#65565A]">
                        {type.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Types */}
      {activeTab === "types" && (
        <section className="bg-[#F8F5F2] py-20">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
                أشكال وتصاميم البرجولات
              </h2>
              <p className="mx-auto max-w-2xl text-[#65565A] md:text-lg">
                نساعدك في اختيار التصميم الذي يتناسب مع مساحة المكان
                وطبيعة الاستخدام.
              </p>
              <div className="mx-auto mt-6 h-[2px] w-24 rounded-full bg-[#D5A74B]" />
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {pergolaTypes.map((type, index) => {
                const Icon = type.icon;

                return (
                  <Card
                    key={index}
                    className="group overflow-hidden rounded-2xl border border-[#E8DDD8] bg-white shadow-sm transition-all duration-300 hover:border-[#D5A74B] hover:shadow-xl"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                      <div className="min-h-56 overflow-hidden">
                        <img
                          src={publicImage(type.image)}
                          alt={type.title}
                          loading="lazy"
                          width={600}
                          height={450}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-col justify-center p-6 text-right">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#542B35]">
                          <Icon className="h-6 w-6 text-[#D5A74B]" />
                        </div>
                        <h3 className="mb-3 text-xl font-bold text-[#542B35]">
                          {type.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#65565A]">
                          {type.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Installation Steps */}
      {activeTab === "steps" && (
        <section className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
                خطوات تنفيذ البرجولات
              </h2>
              <p className="mx-auto max-w-2xl text-[#65565A] md:text-lg">
                نحرص على تنظيم مراحل العمل لتكون تجربة تنفيذ مشروعك واضحة
                من البداية حتى التركيب.
              </p>
              <div className="mx-auto mt-6 h-[2px] w-24 rounded-full bg-[#D5A74B]" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {installationSteps.map((step, index) => (
                <Card
                  key={index}
                  className="group relative h-full rounded-2xl border border-[#E8DDD8] bg-[#F8F5F2] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B] hover:shadow-xl"
                >
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D5A74B]/40 bg-[#542B35] transition-transform duration-300 group-hover:scale-105">
                    <span className="text-2xl font-black text-[#D5A74B]">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-[#542B35]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#65565A]">
                    {step.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {activeTab === "faq" && (
        <section className="bg-[#F8F5F2] py-20">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
                الأسئلة الشائعة عن البرجولات
              </h2>
              <p className="text-[#65565A] md:text-lg">
                إجابات عن أبرز الاستفسارات المتعلقة بتصميم وتنفيذ البرجولات.
              </p>
              <div className="mx-auto mt-6 h-[2px] w-24 rounded-full bg-[#D5A74B]" />
            </div>

            <div className="space-y-5">
              {faqs.map((faq, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border border-[#E8DDD8] bg-white p-6 text-right shadow-sm transition-all duration-300 hover:border-[#D5A74B] hover:shadow-md md:p-8"
                >
                  <h3 className="mb-3 flex items-start gap-3 text-lg font-bold text-[#542B35] md:text-xl">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#D5A74B]" />
                    {faq.question}
                  </h3>
                  <p className="pr-8 text-sm leading-relaxed text-[#65565A] md:text-base">
                    {faq.answer}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-24">
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#8A5360]/35 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D5A74B]/50 bg-[#34272A]/70">
              <Wrench className="h-8 w-8 text-[#D5A74B]" />
            </div>

            <h2 className="mb-6 text-3xl font-black text-[#D5A74B] md:text-5xl">
              هل ترغب في تنفيذ برجولة؟
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-[#F8F5F2]/85 md:text-xl">
              تواصل مع أضواء الشرقية للاستفسار عن تصميم وتنفيذ البرجولات في{" "}
              {client.city} والمنطقة الشرقية، واحصل على عرض يناسب احتياجاتك.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="gap-3 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] px-9 py-6 text-base font-bold text-[#34272A] shadow-xl transition-all hover:-translate-y-0.5 hover:bg-[#C2953D] md:text-lg"
                asChild
              >
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  تواصل عبر واتساب
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="gap-3 rounded-lg border-[1.5px] border-[#D5A74B] bg-transparent px-9 py-6 text-base font-bold text-[#D5A74B] shadow-xl transition-all hover:bg-[#D5A74B] hover:text-[#34272A] md:text-lg"
                asChild
              >
                <a href={contactLinks.phone}>
                  <Phone className="h-5 w-5" />
                  اتصل بنا
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PergolasPage;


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
  Building2,
  Home,
  Store,
  CheckCircle2,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const FrenchCanopiesPage = () => {
  useSEO({
    title: "مظلات فرنسية مقوسة الرياض والخرج | حداد مظلات وسواتر",
    description:
      "تنفيذ وتركيب المظلات الفرنسية المقوسة في الرياض والخرج لمداخل المنازل وواجهات المباني والمحلات والمنشآت، بتصاميم أنيقة تناسب مختلف المساحات.",
    keywords: [
      "مظلات فرنسية الرياض",
      "مظلات فرنسية الخرج",
      "مظلات مقوسة الرياض",
      "مظلات مداخل المنازل",
      "مظلات واجهات المباني",
      "تركيب مظلات فرنسية",
      "حداد مظلات وسواتر الرياض والخرج",
    ],
    canonical: "/french-canopies-detail",
    ogImage: publicImage("french-arch-canopies/header.webp"),
  });

  const features = [
    {
      icon: Shield,
      title: "تصميم عملي",
      description:
        "تغطية المداخل والمساحات الخارجية مع مراعاة طبيعة المكان واحتياجاته.",
    },
    {
      icon: Award,
      title: "طابع جمالي أنيق",
      description:
        "التصميم الفرنسي المقوس يضيف لمسة جمالية مميزة للواجهات والمداخل.",
    },
    {
      icon: Clock,
      title: "تنظيم مراحل التنفيذ",
      description:
        "التنسيق مع العميل ومتابعة مراحل العمل وفق متطلبات الموقع.",
    },
    {
      icon: TrendingUp,
      title: "خيارات متنوعة",
      description:
        "اختيار المقاسات والتفاصيل المناسبة للمساحة والتصميم المعماري.",
    },
  ];

  const services = [
    {
      icon: Home,
      title: "مظلات مداخل المنازل",
      description:
        "تصاميم مقوسة لمداخل المنازل تضيف مظهرًا أنيقًا وتوفر الظل عند المدخل.",
    },
    {
      icon: Building2,
      title: "مظلات واجهات المباني",
      description:
        "مظلات فرنسية تناسب واجهات المباني والمنشآت وتنسجم مع تصميمها.",
    },
    {
      icon: Store,
      title: "مظلات المحلات والمنشآت",
      description:
        "تغطية المداخل والواجهات الخارجية للمحلات والمرافق المختلفة.",
    },
  ];

  const detailedServices = [
    {
      number: "01",
      title: "مظلات فرنسية لمداخل المنازل",
      description:
        "تنفيذ مظلات مقوسة لمداخل المنازل بتصاميم تتناسب مع شكل الواجهة والمساحة المتاحة، وتساعد على توفير الظل وإضافة لمسة جمالية للمدخل.",
      image: "french-arch-canopies/1.webp",
      alt: "مظلات فرنسية مقوسة لمداخل المنازل في الرياض والخرج",
    },
    {
      number: "02",
      title: "مظلات الواجهات الخارجية",
      description:
        "تصميم مظلات فرنسية للواجهات الخارجية بما ينسجم مع الطابع المعماري للمبنى، مع مراعاة المقاسات والتفاصيل المناسبة للموقع.",
      image: "french-arch-canopies/2.webp",
      alt: "مظلات فرنسية مقوسة للواجهات الخارجية",
    },
    {
      number: "03",
      title: "مظلات مداخل المنشآت",
      description:
        "توفير حلول تغطية للمداخل في المنشآت والمباني المختلفة، بتصميم مقوس يناسب طبيعة الاستخدام وشكل المدخل.",
      image: "french-arch-canopies/3.webp",
      alt: "مظلات فرنسية لمداخل المنشآت والمباني",
    },
    {
      number: "04",
      title: "تصاميم فرنسية حسب الطلب",
      description:
        "اختيار شكل المظلة وأبعادها وتفاصيلها بما يتناسب مع مساحة الموقع وتصميم المبنى، للوصول إلى مظهر متناسق وتغطية مناسبة.",
      image: "french-arch-canopies/4.webp",
      alt: "تصاميم مظلات فرنسية مقوسة حسب الطلب",
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F5F2] text-[#34272A]">
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-[#542B35] via-[#542B35] to-[#34272A]">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center animate-fade-in-up">
            <div className="lg:col-span-6 text-right">
              <p className="text-[#D5A74B] font-bold text-lg mb-4">
                {client.companyName}
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-[#D5A74B]">
                مظلات فرنسية مقوسة
                <span className="block mt-2 text-[#F8F5F2]">
                  في الرياض والخرج
                </span>
              </h1>

              <p className="text-lg md:text-xl text-[#F0E7E4] mb-8 leading-relaxed">
                تنفيذ وتركيب المظلات الفرنسية المقوسة بتصاميم أنيقة تناسب
                مداخل المباني والواجهات والمحلات والمساحات الخارجية، وتجمع
                بين المظهر الجمالي والاستفادة العملية من الظل، مع خدمة
                الرياض والخرج.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="text-base md:text-lg px-7 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D]"
                  asChild
                >
                  <a
                    href={contactLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5" strokeWidth={2} />
                    واتساب 0544833545
                  </a>
                </Button>

                <Button
                  size="lg"
                  className="text-base md:text-lg px-7 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D]"
                  asChild
                >
                  <a
                    href={contactLinks.whatsapp2}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5" strokeWidth={2} />
                    واتساب 0534045701
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="text-base md:text-lg px-7 py-6 gap-3 font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] shadow-xl transition-all duration-200 rounded-lg"
                  asChild
                >
                  <a href={contactLinks.phone}>
                    <Phone className="w-5 h-5" strokeWidth={2} />
                    اتصال 0544833545
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="text-base md:text-lg px-7 py-6 gap-3 font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] shadow-xl transition-all duration-200 rounded-lg"
                  asChild
                >
                  <a href={contactLinks.phone2}>
                    <Phone className="w-5 h-5" strokeWidth={2} />
                    اتصال 0534045701
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center group">
              <div className="relative w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 bg-[#D5A74B]/25 rounded-2xl -rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 bg-[#8A5360]/40 rounded-2xl rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />

                <img
                  src={publicImage("french-arch-canopies/header.webp")}
                  alt="مظلات فرنسية مقوسة في الرياض والخرج"
                  className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl border-[3px] border-[#F8F5F2] shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#F8F5F2] border-t border-[#E8DDD8]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#542B35]">
              لماذا تختار المظلات الفرنسية المقوسة؟
            </h2>
            <div className="h-[1.5px] w-24 mx-auto rounded-full bg-[#D5A74B]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group relative flex flex-col animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#8A5360]/15 transition-transform duration-500 group-hover:rotate-0" />

                  <Card className="relative z-10 h-full p-8 text-center hover:-translate-y-1.5 transition-all duration-300 border border-[#E8DDD8] rounded-2xl hover:border-[#D5A74B] bg-white shadow-xl">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center border border-[#E8DDD8] bg-[#F8F5F2]">
                      <Icon
                        className="w-7 h-7 text-[#D5A74B]"
                        strokeWidth={1.85}
                      />
                    </div>

                    <h3 className="text-xl font-bold mb-3 text-[#542B35]">
                      {feature.title}
                    </h3>

                    <p className="text-[#65565A] leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white border-t border-[#E8DDD8]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#542B35]">
              خدماتنا المتخصصة
            </h2>
            <p className="text-lg md:text-xl text-[#65565A] max-w-2xl mx-auto">
              نقدم تصاميم مظلات فرنسية مقوسة للمداخل والواجهات والمساحات
              الخارجية في الرياض والخرج.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Card
                  key={index}
                  className="group p-8 text-center border border-[#E8DDD8] rounded-2xl bg-[#F8F5F2] shadow-xl hover:border-[#D5A74B] hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center border border-[#E8DDD8] bg-white">
                    <Icon
                      className="w-7 h-7 text-[#D5A74B]"
                      strokeWidth={1.85}
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[#542B35]">
                    {service.title}
                  </h3>

                  <p className="text-[#65565A] leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-[#F8F5F2] border-t border-[#E8DDD8]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#542B35]">
              تفاصيل خدماتنا
            </h2>
            <p className="text-lg md:text-xl text-[#65565A] max-w-2xl mx-auto">
              تعرف على خيارات المظلات الفرنسية المقوسة واستخداماتها المختلفة.
            </p>
            <div className="h-[1.5px] w-24 mx-auto mt-6 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="space-y-16">
            {detailedServices.map((service, index) => (
              <div
                key={service.number}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center animate-fade-in-up ${
                  index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="group relative">
                  <div className="pointer-events-none absolute inset-0 bg-[#D5A74B]/20 rounded-2xl -rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 bg-[#8A5360]/20 rounded-2xl rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />

                  <div className="relative z-10 overflow-hidden rounded-2xl border-[3px] border-white shadow-xl">
                    <img
                      src={publicImage(service.image)}
                      alt={service.alt}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 rounded-lg bg-[#D5A74B] px-5 py-2 text-[#34272A] font-black shadow-lg">
                      {service.number}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <h3 className="text-2xl md:text-3xl font-black mb-5 text-[#542B35]">
                    {service.title}
                  </h3>

                  <p className="text-lg text-[#65565A] leading-loose mb-7">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-3 text-[#65565A]">
                    <CheckCircle2 className="w-6 h-6 text-[#D5A74B] shrink-0" />
                    <span>تصميم وتنفيذ بما يناسب طبيعة الموقع</span>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button
                      className="gap-3 font-bold rounded-lg bg-[#542B35] text-[#F8F5F2] hover:bg-[#34272A] transition-all"
                      asChild
                    >
                      <a
                        href={contactLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-5 h-5" />
                        واتساب 0544833545
                      </a>
                    </Button>

                    <Button
                      className="gap-3 font-bold rounded-lg bg-[#542B35] text-[#F8F5F2] hover:bg-[#34272A] transition-all"
                      asChild
                    >
                      <a
                        href={contactLinks.whatsapp2}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-5 h-5" />
                        واتساب 0534045701
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#542B35] to-[#34272A] border-t border-[#6D4650]">
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#D5A74B]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#8A5360]/30 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-black text-[#D5A74B] mb-6">
              هل تحتاج إلى مظلة فرنسية مقوسة؟
            </h2>

            <p className="text-lg md:text-xl text-[#F0E7E4] mb-8 leading-relaxed">
              تواصل مع {client.companyName} لمناقشة احتياجك واختيار
              التصميم المناسب للمداخل والواجهات والمساحات الخارجية
              في الرياض والخرج.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D]"
                asChild
              >
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2} />
                  واتساب 0544833545
                </a>
              </Button>

              <Button
                size="lg"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D]"
                asChild
              >
                <a
                  href={contactLinks.whatsapp2}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2} />
                  واتساب 0534045701
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] shadow-xl transition-all duration-200 rounded-lg"
                asChild
              >
                <a href={contactLinks.phone} dir="ltr">
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  اتصال 0544833545
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] shadow-xl transition-all duration-200 rounded-lg"
                asChild
              >
                <a href={contactLinks.phone2} dir="ltr">
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  اتصال 0534045701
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

export default FrenchCanopiesPage;

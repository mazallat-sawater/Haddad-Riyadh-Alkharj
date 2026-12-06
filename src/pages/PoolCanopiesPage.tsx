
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
  TrendingUp,
  Waves,
  Home,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const PoolCanopiesPage = () => {
  useSEO({
    title: "مظلات مسابح الرياض والخرج | حداد مظلات وسواتر",
    description:
      "حداد مظلات وسواتر الرياض والخرج لتنفيذ وتركيب مظلات المسابح المنزلية ومسابح المنشآت والجلسات الخارجية المحيطة بها بتصاميم متنوعة.",
    keywords: [
      "مظلات مسابح الرياض",
      "مظلات مسابح الخرج",
      "تركيب مظلات مسابح",
      "مظلات مسابح منزلية",
      "مظلات جلسات المسابح",
      "مظلات مسابح خارجية",
      "حداد مظلات وسواتر الرياض والخرج",
    ],
    canonical: "/pool-canopies-detail",
    ogImage: publicImage("pool-canopies/header.webp"),
  });

  const features = [
    {
      icon: Shield,
      title: "توفير الظل",
      description:
        "تساعد مظلات المسابح على توفير الظل للمسبح والمساحات المحيطة به.",
    },
    {
      icon: Award,
      title: "تصاميم متنوعة",
      description:
        "خيارات تصميم تتناسب مع مساحة المسبح وطبيعة المكان المحيط به.",
    },
    {
      icon: Clock,
      title: "تنظيم مراحل التنفيذ",
      description:
        "تنسيق العمل ومراحله بما يتناسب مع طبيعة الموقع واحتياجات المشروع.",
    },
    {
      icon: TrendingUp,
      title: "استغلال المساحة",
      description:
        "تخطيط التغطية بما يساعد على الاستفادة من المسابح والجلسات الخارجية.",
    },
  ];

  const services = [
    {
      icon: Home,
      title: "مظلات المسابح المنزلية",
      description:
        "تغطية المسابح المنزلية والمساحات المحيطة بها بتصاميم تناسب الموقع.",
    },
    {
      icon: Building2,
      title: "مظلات مسابح المنشآت",
      description:
        "حلول تغطية للمسابح في المنشآت والمرافق المختلفة حسب طبيعة الاستخدام.",
    },
    {
      icon: Waves,
      title: "مظلات جلسات المسابح",
      description:
        "توفير الظل لمناطق الجلوس والاستراحة المحيطة بالمسبح.",
    },
  ];

  const detailedServices = [
    {
      number: "01",
      title: "مظلات المسابح المنزلية",
      description:
        "تنفيذ مظلات للمسابح المنزلية بما يتناسب مع مساحة المسبح والتصميم العام للمكان، مع مراعاة توزيع التغطية والاستفادة من المساحة المحيطة.",
      image: "pool-canopies/1.webp",
      alt: "مظلات المسابح المنزلية في الرياض والخرج",
    },
    {
      number: "02",
      title: "تغطية المسابح في المنشآت",
      description:
        "توفير خيارات لتغطية المسابح في المنشآت والمرافق المختلفة، مع اختيار التصميم والمقاسات وفق مساحة المسبح وطبيعة الموقع.",
      image: "pool-canopies/2.webp",
      alt: "مظلات المسابح في المنشآت",
    },
    {
      number: "03",
      title: "مظلات الجلسات المحيطة بالمسبح",
      description:
        "تصميم مظلات لمناطق الجلوس والاستراحة بجوار المسابح، لتوفير أماكن مظللة تساعد على الاستمتاع بالمساحات الخارجية.",
      image: "pool-canopies/3.webp",
      alt: "مظلات جلسات المسابح",
    },
    {
      number: "04",
      title: "تصميم يناسب مساحة المسبح",
      description:
        "اختيار شكل المظلة وأبعادها وتوزيعها بما يتناسب مع مساحة المسبح والمناطق المحيطة به، مع مراعاة طبيعة الاستخدام.",
      image: "pool-canopies/4.webp",
      alt: "تصميم مظلات المسابح",
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F5F2] text-[#34272A]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#542B35] via-[#542B35] to-[#34272A] pt-32 pb-24">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="text-right lg:col-span-6">
              <p className="mb-4 text-lg font-bold text-[#D5A74B]">
                {client.companyName}
              </p>

              <h1 className="mb-6 text-4xl font-black leading-tight text-[#D5A74B] md:text-5xl lg:text-6xl">
                مظلات مسابح
                <span className="mt-2 block text-[#F8F5F2]">
                  في الرياض والخرج
                </span>
              </h1>

              <p className="mb-8 text-lg leading-relaxed text-[#F0E7E4] md:text-xl">
                تنفيذ وتركيب مظلات المسابح بتصاميم تناسب المسابح المنزلية
                ومسابح المنشآت والجلسات الخارجية المحيطة بها، وتساعد على توفير
                الظل والاستفادة من المساحة.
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

              <div className="mt-5 flex flex-wrap gap-4">
                <a
                  href={contactLinks.phone}
                  className="text-sm font-bold text-[#F1D69F] underline underline-offset-4"
                >
                  اتصال: {client.phone}
                </a>
                <a
                  href={contactLinks.phone2}
                  className="text-sm font-bold text-[#F1D69F] underline underline-offset-4"
                >
                  اتصال: {client.phone2}
                </a>
              </div>
            </div>

            <div className="group relative flex justify-center lg:col-span-6">
              <div className="relative w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 -rotate-2 scale-[1.02] rounded-2xl bg-[#D5A74B]/25 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-2 scale-[1.02] rounded-2xl bg-[#8A5360]/40 transition-transform duration-500 group-hover:rotate-0" />

                <img
                  src={publicImage("pool-canopies/header.webp")}
                  alt={`مظلات مسابح في الرياض والخرج - ${client.shortName}`}
                  width={900}
                  height={675}
                  fetchPriority="high"
                  className="relative z-10 aspect-[4/3] w-full rounded-2xl border-[3px] border-[#F8F5F2] object-cover shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-[#E8DDD8] bg-[#F8F5F2] py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
              لماذا تختار مظلات المسابح لدينا؟
            </h2>
            <div className="mx-auto h-[1.5px] w-24 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group relative flex flex-col"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#8A5360]/15 transition-transform duration-500 group-hover:rotate-0" />

                  <Card className="relative z-10 h-full rounded-2xl border border-[#E8DDD8] bg-white p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#E8DDD8] bg-[#F8F5F2]">
                      <Icon
                        className="h-7 w-7 text-[#D5A74B]"
                        strokeWidth={1.85}
                      />
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-[#542B35]">
                      {feature.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#65565A]">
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
      <section className="border-t border-[#E8DDD8] bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
              خدماتنا المتخصصة
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[#65565A] md:text-xl">
              نقدم حلول مظلات للمسابح المنزلية والمنشآت والجلسات الخارجية في
              الرياض والخرج.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Card
                  key={index}
                  className="group rounded-2xl border border-[#E8DDD8] bg-[#F8F5F2] p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]"
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#E8DDD8] bg-white">
                    <Icon
                      className="h-7 w-7 text-[#D5A74B]"
                      strokeWidth={1.85}
                    />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[#542B35]">
                    {service.title}
                  </h3>

                  <p className="leading-relaxed text-[#65565A]">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="border-t border-[#E8DDD8] bg-[#F8F5F2] py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-black text-[#542B35] md:text-5xl">
              تفاصيل خدماتنا
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[#65565A] md:text-xl">
              تعرف على خيارات تغطية المسابح والمساحات الخارجية المحيطة بها.
            </p>
            <div className="mx-auto mt-6 h-[1.5px] w-24 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="space-y-16">
            {detailedServices.map((service, index) => (
              <div
                key={service.number}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 ${
                  index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="group relative">
                  <div className="pointer-events-none absolute inset-0 -rotate-2 scale-[1.02] rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 scale-[1.02] rounded-2xl bg-[#8A5360]/20 transition-transform duration-500 group-hover:rotate-0" />

                  <div className="relative z-10 overflow-hidden rounded-2xl border-[3px] border-white shadow-xl">
                    <img
                      src={publicImage(service.image)}
                      alt={service.alt}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute right-4 top-4 rounded-lg bg-[#D5A74B] px-5 py-2 font-black text-[#34272A] shadow-lg">
                      {service.number}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <h3 className="mb-5 text-2xl font-black text-[#542B35] md:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mb-7 text-lg leading-loose text-[#65565A]">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-3 text-[#65565A]">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-[#D5A74B]" />
                    <span>تصميم وتنفيذ بما يناسب طبيعة الموقع</span>
                  </div>

                  <div className="mt-8">
                    <Button
                      className="gap-3 rounded-lg bg-[#542B35] font-bold text-[#F8F5F2] transition-all hover:bg-[#34272A]"
                      asChild
                    >
                      <a
                        href={contactLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-5 w-5" />
                        اطلب الخدمة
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
      <section className="relative overflow-hidden border-t border-[#6D4650] bg-gradient-to-br from-[#542B35] to-[#34272A] py-24">
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#D5A74B]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#8A5360]/30 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-3xl font-black text-[#D5A74B] md:text-5xl">
              هل تحتاج إلى مظلة لمسبحك؟
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-[#F0E7E4] md:text-xl">
              تواصل مع {client.companyName} لمناقشة احتياجك واختيار التصميم
              المناسب للمسبح والمساحة المحيطة به في الرياض والخرج.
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

            <div className="mt-6 flex flex-wrap justify-center gap-6">
              <a href={contactLinks.phone} className="font-bold text-[#F1D69F]">
                <Phone className="ml-2 inline h-4 w-4" />
                {client.phone}
              </a>
              <a href={contactLinks.phone2} className="font-bold text-[#F1D69F]">
                <Phone className="ml-2 inline h-4 w-4" />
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

export default PoolCanopiesPage;

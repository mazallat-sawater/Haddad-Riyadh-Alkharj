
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
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const LaserShuttersPage = () => {
  useSEO({
    title: "سواتر ليزر الرياض والخرج | حداد مظلات وسواتر",
    description:
      "تنفيذ وتركيب سواتر الليزر الحديد والألمنيوم والسواتر الزخرفية وسواتر الشرائح وبديل الخشب في الرياض والخرج، بتصاميم متنوعة تناسب المنازل والمنشآت.",
    keywords: [
      "سواتر ليزر الرياض",
      "سواتر ليزر الخرج",
      "تركيب سواتر ليزر",
      "سواتر حديد ليزر",
      "سواتر ألمنيوم",
      "سواتر شرائح",
      "سواتر بديل الخشب",
      "حداد مظلات وسواتر الرياض والخرج",
    ],
    canonical: "/laser-shutters-detail",
    ogImage: publicImage("LaserShutters1/1.webp"),
  });

  const services = [
    {
      title: "ساتر ليزر حديد",
      description:
        "سواتر حديد مقصوصة بالليزر بدقة، تتيح تصاميم متنوعة تجمع بين المتانة والمظهر الجمالي.",
    },
    {
      title: "ساتر ليزر ألمنيوم",
      description:
        "سواتر ألمنيوم بتصاميم أنيقة وخفيفة الوزن، تناسب المباني الحديثة والواجهات العصرية.",
    },
    {
      title: "ساتر ليزر جداري",
      description:
        "سواتر تركب على الأسوار والجدران لزيادة الخصوصية وتحسين المظهر الخارجي للمبنى.",
    },
    {
      title: "ساتر ليزر خارجي",
      description:
        "حلول مناسبة للفلل والاستراحات والأسوار الخارجية لتوفير الخصوصية والحماية.",
    },
    {
      title: "ساتر ليزر زخرفي",
      description:
        "تصاميم زخرفية مخصصة بالقص بالليزر تضيف لمسة جمالية للمباني والواجهات.",
    },
    {
      title: "ساتر ليزر مودرن",
      description:
        "تصاميم عصرية تتناسب مع مختلف أنماط الديكور والتصميم المعماري.",
    },
  ];

  const detailedServices = [
    {
      title: "ساتر ليزر حديد",
      description:
        "نوفر سواتر ليزر حديدية بتصاميم متنوعة باستخدام تقنية القص بالليزر، بما يتيح تنفيذ أشكال زخرفية وعصرية تناسب الأسوار والفلل والمنازل في الرياض والخرج.",
      image: "LaserShutters1/2.webp",
    },
    {
      title: "سواتر شرائح",
      description:
        "سواتر الشرائح تتميز بتصميمها العصري وتساعد على توفير الخصوصية للمباني والفلل، مع خيارات متنوعة من الأشكال والألوان والمقاسات حسب طبيعة الموقع.",
      image: "LaserShutters1/1.webp",
    },
    {
      title: "ساتر ليزر زخرفي",
      description:
        "تصاميم زخرفية فنية مخصصة باستخدام تقنيات القص الدقيق بالليزر، لتناسب واجهات المنازل والأسوار والمساحات الخارجية.",
      image: "LaserShutters1/2.webp",
    },
    {
      title: "سواتر بديل الخشب",
      description:
        "سواتر بديل الخشب بتصميم عصري وأنيق تمنح الخصوصية والجمال للفلل والمنازل، مع خيارات متعددة تناسب شكل الواجهة والمساحة.",
      image: "LaserShutters1/3.webp",
    },
  ];

  const features = [
    {
      icon: Award,
      title: "تنفيذ متقن",
      description:
        "الاهتمام بتفاصيل التصنيع والتركيب للحصول على نتيجة مناسبة للموقع.",
    },
    {
      icon: Shield,
      title: "خيارات متنوعة",
      description:
        "توفير أنواع وتصاميم مختلفة من السواتر لتناسب احتياجات المنازل والمنشآت.",
    },
    {
      icon: TrendingUp,
      title: "أسعار مناسبة",
      description:
        "حلول متعددة تناسب طبيعة المشروع والميزانية المطلوبة.",
    },
    {
      icon: Clock,
      title: "الالتزام بالمواعيد",
      description:
        "تنظيم مراحل العمل والتنسيق مع العميل أثناء التنفيذ والتركيب.",
    },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F8F5F2] text-[#34272A]"
    >
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-[#542B35] via-[#542B35] to-[#34272A]">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-right">
              <div className="inline-block mb-6 px-5 py-2 bg-[#34272A]/50 rounded-lg border border-[#D5A74B]/50">
                <span className="text-[#D5A74B] font-bold text-base">
                  {client.companyName}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight text-[#D5A74B]">
                سواتر ليزر الرياض والخرج
                <span className="block mt-2 text-[#F8F5F2]">
                  قص دقيق وتصاميم مميزة
                </span>
              </h1>

              <p className="text-lg md:text-xl mb-8 text-[#F0E7E4] leading-relaxed">
                تنفيذ وتركيب سواتر الليزر الحديد والألمنيوم والسواتر
                الزخرفية والشرائح وبديل الخشب، بتصاميم متنوعة تناسب
                المنازل والفلل والمنشآت في الرياض والخرج.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button
                  className="rounded-lg gap-2 px-7 py-6 text-base font-bold border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:-translate-y-0.5 transition-all duration-200 shadow-xl"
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
                  className="rounded-lg gap-2 px-7 py-6 text-base font-bold border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:-translate-y-0.5 transition-all duration-200 shadow-xl"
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
                  variant="outline"
                  className="rounded-lg gap-2 px-7 py-6 text-base font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] transition-all duration-200 shadow-xl"
                  asChild
                >
                  <a href={contactLinks.phone} dir="ltr">
                    <Phone className="w-5 h-5" strokeWidth={2} />
                    0544833545
                  </a>
                </Button>

                <Button
                  variant="outline"
                  className="rounded-lg gap-2 px-7 py-6 text-base font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] transition-all duration-200 shadow-xl"
                  asChild
                >
                  <a href={contactLinks.phone2} dir="ltr">
                    <Phone className="w-5 h-5" strokeWidth={2} />
                    0534045701
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center group">
              <div className="relative w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 bg-[#D5A74B]/25 rounded-2xl -rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 bg-[#8A5360]/40 rounded-2xl rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />
                <img
                  src={publicImage("LaserShutters1/1.webp")}
                  alt="سواتر ليزر في الرياض والخرج"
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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-[#542B35]">
              لماذا تختار خدماتنا؟
            </h2>
            <div className="h-[1.5px] w-24 mx-auto rounded-full bg-[#D5A74B]" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;

              return (
                <div key={i} className="group relative flex flex-col">
                  <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                  <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#8A5360]/15 transition-transform duration-500 group-hover:rotate-0" />

                  <Card className="relative z-10 h-full p-6 text-center rounded-2xl border border-[#E8DDD8] hover:border-[#D5A74B] hover:-translate-y-1.5 transition-all duration-300 bg-white shadow-xl">
                    <div className="w-14 h-14 mx-auto mb-3 rounded-full flex items-center justify-center border border-[#E8DDD8] bg-[#F8F5F2]">
                      <Icon
                        className="w-6 h-6 text-[#D5A74B]"
                        strokeWidth={1.85}
                      />
                    </div>

                    <h3 className="font-bold mb-2 text-lg text-[#542B35]">
                      {f.title}
                    </h3>

                    <p className="text-sm text-[#65565A] leading-relaxed">
                      {f.description}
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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-[#542B35]">
              خدماتنا المتخصصة
            </h2>
            <p className="text-lg md:text-xl text-[#65565A]">
              حلول متنوعة لسواتر الليزر في الرياض والخرج
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group relative flex flex-col">
                <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#8A5360]/15 transition-transform duration-500 group-hover:rotate-0" />

                <Card className="relative z-10 h-full p-8 rounded-2xl border border-[#E8DDD8] hover:border-[#D5A74B] hover:-translate-y-1.5 transition-all duration-300 bg-[#F8F5F2] shadow-xl text-right">
                  <h3 className="text-2xl font-bold mb-3 text-[#542B35]">
                    {service.title}
                  </h3>
                  <p className="text-[#65565A] leading-relaxed text-sm md:text-base">
                    {service.description}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-[#F8F5F2] border-t border-[#E8DDD8]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-[#542B35]">
              تفاصيل خدماتنا
            </h2>
            <div className="h-[1.5px] w-24 mx-auto rounded-full bg-[#D5A74B]" />
          </div>

          <div className="space-y-10">
            {detailedServices.map((service, index) => (
              <div key={index} className="group relative">
                <div className="pointer-events-none absolute inset-0 -rotate-1 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-1 rounded-2xl bg-[#8A5360]/15 transition-transform duration-500 group-hover:rotate-0" />

                <Card className="relative z-10 overflow-hidden rounded-2xl border border-[#E8DDD8] hover:border-[#D5A74B] hover:-translate-y-1 transition-all duration-300 bg-white shadow-xl">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/2 relative overflow-hidden p-4 md:p-6 flex items-center justify-center">
                      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl border-[3px] border-white shadow-lg">
                        <img
                          src={publicImage(service.image)}
                          alt={service.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#34272A]/50 to-transparent" />
                      </div>
                    </div>

                    <div className="md:w-1/2 p-8 md:p-12 text-right flex flex-col justify-center">
                      <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#542B35]">
                        {service.title}
                      </h3>

                      <p className="text-base md:text-lg text-[#65565A] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-3 mt-7">
                        <Button
                          className="rounded-lg gap-2 px-5 py-5 font-bold bg-[#542B35] text-[#F8F5F2] hover:bg-[#34272A]"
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
                          className="rounded-lg gap-2 px-5 py-5 font-bold bg-[#542B35] text-[#F8F5F2] hover:bg-[#34272A]"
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
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#542B35] to-[#34272A] border-t border-[#6D4650]">
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#D5A74B]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#8A5360]/30 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-[#D5A74B] mb-6">
            جاهزون لتنفيذ سواتر الليزر؟
          </h2>

          <p className="text-lg md:text-xl text-[#F0E7E4] mb-8">
            تواصل مع {client.companyName} للاستفسار عن خدمات السواتر
            واختيار التصميم المناسب في الرياض والخرج.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              className="rounded-lg gap-2 px-8 py-6 text-base font-bold border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:-translate-y-0.5 transition-all duration-200 shadow-xl"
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
              className="rounded-lg gap-2 px-8 py-6 text-base font-bold border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:-translate-y-0.5 transition-all duration-200 shadow-xl"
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
              variant="outline"
              className="rounded-lg bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] gap-2 px-8 py-6 text-base font-bold transition-all duration-200 shadow-xl"
              asChild
            >
              <a href={contactLinks.phone} dir="ltr">
                <Phone className="w-5 h-5" strokeWidth={2} />
                0544833545
              </a>
            </Button>

            <Button
              variant="outline"
              className="rounded-lg bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] gap-2 px-8 py-6 text-base font-bold transition-all duration-200 shadow-xl"
              asChild
            >
              <a href={contactLinks.phone2} dir="ltr">
                <Phone className="w-5 h-5" strokeWidth={2} />
                0534045701
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LaserShuttersPage;

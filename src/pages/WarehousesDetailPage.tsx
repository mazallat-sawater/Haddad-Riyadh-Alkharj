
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
  CheckCircle2,
  ArrowLeft,
  Warehouse,
  Building2,
  Layers,
  Wrench,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const WarehousesDetailPage = () => {
  useSEO({
    title: "هناجر ومستودعات الرياض والخرج | حداد مظلات وسواتر",
    description:
      "تنفيذ هناجر ومستودعات حديدية في الرياض والخرج، وتصميم الهياكل المعدنية ومستودعات الساندوتش بانل وحظائر المزارع وصيانة الهناجر.",
    keywords: [
      "هناجر الرياض",
      "هناجر الخرج",
      "تركيب هناجر",
      "مستودعات حديدية",
      "تنفيذ مستودعات",
      "هناجر سندويش بانل",
      "مظلات ومستودعات",
      "حداد مظلات وسواتر الرياض والخرج",
    ],
    ogImage: publicImage("WarehousesDetail1/1.webp"),
    ogType: "website",
    preloadImages: [publicImage("WarehousesDetail1/1.webp")],
    preconnect: [
      "https://fonts.googleapis.com",
      "https://fonts.gstatic.com",
    ],
  });

  const services = [
    {
      icon: Warehouse,
      title: "هناجر حديدية",
      description:
        "تصميم وتنفيذ هناجر حديدية بمساحات مختلفة للمستودعات والمصانع والمنشآت التجارية في الرياض والخرج.",
    },
    {
      icon: Building2,
      title: "مستودعات صناعية",
      description:
        "إنشاء مستودعات متكاملة بهياكل معدنية قوية وتغطيات مناسبة لطبيعة الاستخدام والتخزين.",
    },
    {
      icon: Layers,
      title: "هناجر ساندوتش بانل",
      description:
        "تنفيذ هناجر بألواح الساندوتش بانل التي توفر العزل الحراري والصوتي وتناسب مختلف الأنشطة.",
    },
    {
      icon: Warehouse,
      title: "هناجر مزارع",
      description:
        "تصميم وتنفيذ هياكل للمزارع والحظائر مع مراعاة التهوية والحماية من العوامل الجوية.",
    },
    {
      icon: Shield,
      title: "هناجر خفيفة الوزن",
      description:
        "حلول اقتصادية وعملية بهياكل متينة تناسب المزارع والمواقع التي تحتاج إلى تغطيات واسعة.",
    },
    {
      icon: Wrench,
      title: "صيانة وتوسعة الهناجر",
      description:
        "صيانة الهناجر القائمة وإجراء التعديلات والتوسعات بما يتناسب مع احتياجات المشروع.",
    },
  ];

  const detailedServices = [
    {
      title: "هناجر حديدية",
      description:
        "ننفذ هناجر حديدية بهياكل معدنية متينة وتصاميم هندسية تناسب المستودعات والمنشآت الصناعية والتجارية في الرياض والخرج. نهتم بجودة المواد ودقة التنفيذ واختيار الحل المناسب لمساحة المشروع وطبيعة استخدامه.",
      image: "WarehousesDetail1/2.webp",
      points: [
        "هياكل حديدية قوية ومتينة",
        "تصاميم تناسب المساحات المختلفة",
        "تنفيذ للمستودعات والمنشآت الصناعية",
      ],
    },
    {
      title: "مستودعات بساندوتش بانل",
      description:
        "نوفر حلول إنشاء مستودعات متكاملة باستخدام الهياكل المعدنية وألواح الساندوتش بانل، لتوفير تغطية عملية وعزل حراري وصوتي مناسب. تناسب هذه المستودعات الأنشطة الصناعية والتجارية ومختلف احتياجات التخزين في الرياض والخرج.",
      image: "WarehousesDetail1/3.webp",
      points: [
        "ألواح ساندوتش بانل للعزل",
        "هياكل معدنية متكاملة",
        "حلول مناسبة للتخزين التجاري والصناعي",
      ],
    },
    {
      title: "هناجر مزارع وحظائر",
      description:
        "نصمم وننفذ هناجر المزارع والحظائر بهياكل عملية ومتينة، مع مراعاة طبيعة الموقع واحتياجات التهوية والحماية من أشعة الشمس والعوامل الجوية، لخدمة المشاريع الزراعية في الرياض والخرج.",
      image: "WarehousesDetail1/4.webp",
      points: [
        "تصاميم مناسبة للمزارع والحظائر",
        "مراعاة التهوية وطبيعة الاستخدام",
        "هياكل عملية بمساحات متنوعة",
      ],
    },
  ];

  const features = [
    {
      icon: Award,
      title: "خبرة في التنفيذ",
      description:
        "اهتمام بتنفيذ مشاريع الهناجر والمستودعات بمختلف المساحات والاستخدامات.",
    },
    {
      icon: Shield,
      title: "جودة في التنفيذ",
      description:
        "الاهتمام باختيار المواد المناسبة وجودة الهياكل والتشطيبات.",
    },
    {
      icon: TrendingUp,
      title: "أسعار مناسبة",
      description:
        "حلول متنوعة تناسب طبيعة المشروع والميزانية المطلوبة.",
    },
    {
      icon: Clock,
      title: "الالتزام بالمواعيد",
      description:
        "تنظيم مراحل العمل والحرص على إنجاز المشاريع وفق الجدول المتفق عليه.",
    },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F8F5F2] text-[#34272A]"
    >
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A]">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center animate-fade-in-up">
            <div className="lg:col-span-6 text-right">
              <div className="inline-block mb-6 px-5 py-2 bg-[#34272A]/85 rounded-lg border border-[#D5A74B]/50">
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D5A74B] font-bold text-base hover:text-[#F8F5F2] transition-colors"
                >
                  تنفيذ هناجر ومستودعات في الرياض والخرج
                </a>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-[#D5A74B]">
                هناجر ومستودعات
                <span className="block mt-2 text-[#F8F5F2]">
                  حديدية متكاملة
                </span>
              </h1>

              <p className="text-lg md:text-xl text-[#F8F5F2]/85 mb-8 leading-relaxed">
                تصميم وتنفيذ هناجر ومستودعات حديدية بمساحات متنوعة، مع حلول
                تغطية وعزل تناسب المشاريع الصناعية والتجارية والزراعية في
                الرياض والخرج.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
                <Button
                  size="lg"
                  className="text-base md:text-lg px-7 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:text-[#34272A]"
                  asChild
                >
                  <a
                    href={contactLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5" strokeWidth={2} />
                    واتساب الرقم الأول
                  </a>
                </Button>

                <Button
                  size="lg"
                  className="text-base md:text-lg px-7 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:text-[#34272A]"
                  asChild
                >
                  <a
                    href={contactLinks.whatsapp2}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5" strokeWidth={2} />
                    واتساب الرقم الثاني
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
                    اتصال بالرقم الأول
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
                    اتصال بالرقم الثاني
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center group">
              <div className="relative w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 bg-[#8A5360]/35 rounded-2xl -rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 bg-[#D5A74B]/20 rounded-2xl rotate-2 scale-[1.02] transition-transform duration-500 group-hover:rotate-0" />

                <img
                  src={publicImage("WarehousesDetail1/1.webp")}
                  alt="تنفيذ هناجر ومستودعات حديدية في الرياض والخرج"
                  className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl border-[3px] border-[#F8F5F2] shadow-xl"
                  fetchPriority="high"
                  width={800}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#F8F5F2]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#542B35]">
              لماذا تختارنا؟
            </h2>
            <p className="text-[#65565A] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              نحرص على تقديم حلول عملية لتنفيذ الهناجر والمستودعات بجودة
              واهتمام بالتفاصيل من بداية المشروع حتى اكتماله في الرياض والخرج.
            </p>
            <div className="h-[2px] w-24 mx-auto mt-6 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Card
                  key={index}
                  className="group h-full p-8 text-center bg-white border border-[#E8DDD8] rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-[#D5A74B]/70 transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center bg-[#F8F5F2] border border-[#E8DDD8] group-hover:bg-[#542B35] group-hover:border-[#542B35] transition-colors duration-300">
                    <Icon
                      className="w-8 h-8 text-[#D5A74B]"
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[#542B35]">
                    {feature.title}
                  </h3>

                  <p className="text-[#65565A] leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white border-y border-[#E8DDD8]/70">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#542B35]">
              خدماتنا المتخصصة
            </h2>

            <p className="text-lg text-[#65565A] max-w-2xl mx-auto leading-relaxed">
              نقدم مجموعة من حلول الهناجر والمستودعات لتلبية احتياجات
              المشاريع المختلفة في الرياض والخرج.
            </p>

            <div className="h-[2px] w-24 mx-auto mt-6 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Card
                  key={index}
                  className="group h-full p-7 bg-[#F8F5F2] border border-[#E8DDD8] rounded-2xl hover:border-[#D5A74B] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 mb-5 rounded-xl flex items-center justify-center bg-[#542B35] group-hover:bg-[#D5A74B] transition-colors duration-300">
                    <Icon
                      className="w-7 h-7 text-[#D5A74B] group-hover:text-[#34272A] transition-colors duration-300"
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[#542B35]">
                    {service.title}
                  </h3>

                  <p className="text-[#65565A] leading-relaxed text-sm md:text-base">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-[#F8F5F2]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#542B35]">
              تفاصيل خدماتنا
            </h2>

            <p className="text-[#65565A] text-base md:text-lg max-w-2xl mx-auto">
              تعرف على أبرز حلول تنفيذ الهناجر والمستودعات التي نقدمها
              لمختلف أنواع المشاريع.
            </p>

            <div className="h-[2px] w-24 mx-auto mt-6 rounded-full bg-[#D5A74B]" />
          </div>

          <div className="space-y-12">
            {detailedServices.map((service, index) => (
              <div
                key={index}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card className="overflow-hidden bg-white border border-[#E8DDD8] rounded-2xl shadow-sm hover:shadow-xl hover:border-[#D5A74B]/70 transition-all duration-300">
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 items-center ${
                      index % 2 !== 0 ? "md:[&>div:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="p-4 md:p-7">
                      <div className="relative overflow-hidden rounded-2xl border-[3px] border-white shadow-lg">
                        <img
                          src={publicImage(service.image)}
                          alt={`${service.title} في الرياض والخرج`}
                          loading="lazy"
                          width={800}
                          height={600}
                          className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#34272A]/45 to-transparent" />

                        <div className="absolute bottom-4 right-4 w-11 h-11 flex items-center justify-center rounded-xl bg-[#542B35]/95 border border-[#D5A74B] shadow-lg">
                          <span className="text-lg font-black text-[#D5A74B]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-7 md:p-10 lg:p-12 text-right">
                      <span className="inline-block mb-4 text-sm font-bold text-[#A47A35]">
                        حلول الهناجر والمستودعات
                      </span>

                      <h3 className="text-2xl md:text-3xl font-black mb-5 text-[#542B35]">
                        {service.title}
                      </h3>

                      <p className="text-base md:text-lg text-[#65565A] leading-loose mb-6">
                        {service.description}
                      </p>

                      <ul className="space-y-3 mb-8">
                        {service.points.map((point, pointIndex) => (
                          <li
                            key={pointIndex}
                            className="flex items-center gap-3 text-[#65565A]"
                          >
                            <CheckCircle2
                              className="w-5 h-5 shrink-0 text-[#D5A74B]"
                              strokeWidth={2}
                            />
                            <span className="text-sm md:text-base">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-3">
                        <Button
                          className="gap-2 rounded-lg bg-[#542B35] text-white hover:bg-[#34272A] px-6 py-5 font-bold transition-all duration-300"
                          asChild
                        >
                          <a
                            href={contactLinks.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            اطلب الخدمة
                            <ArrowLeft className="w-4 h-4" />
                          </a>
                        </Button>

                        <Button
                          className="gap-2 rounded-lg bg-[#542B35] text-white hover:bg-[#34272A] px-6 py-5 font-bold transition-all duration-300"
                          asChild
                        >
                          <a
                            href={contactLinks.whatsapp2}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            واتساب الرقم الثاني
                            <MessageCircle className="w-4 h-4" />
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

      {/* Contact */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A]">
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#8A5360]/35 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl border border-[#D5A74B]/50 bg-[#34272A]/70 flex items-center justify-center">
              <Warehouse className="w-8 h-8 text-[#D5A74B]" />
            </div>

            <h2 className="text-3xl md:text-5xl font-black text-[#D5A74B] mb-6">
              جاهزون لتنفيذ مشروعك؟
            </h2>

            <p className="text-lg md:text-xl text-[#F8F5F2]/85 mb-8 leading-relaxed max-w-3xl mx-auto">
              تواصل معنا الآن لمناقشة احتياجات مشروعك والحصول على استشارة
              وعرض سعر مناسب لتنفيذ الهنجر أو المستودع في الرياض والخرج.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:text-[#34272A]"
                asChild
              >
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2} />
                  واتساب الرقم الأول
                </a>
              </Button>

              <Button
                size="lg"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold shadow-xl hover:-translate-y-0.5 transition-all duration-200 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] text-[#34272A] hover:bg-[#C2953D] hover:text-[#34272A]"
                asChild
              >
                <a
                  href={contactLinks.whatsapp2}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2} />
                  واتساب الرقم الثاني
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] shadow-xl transition-all duration-200 rounded-lg"
                asChild
              >
                <a href={contactLinks.phone}>
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  اتصال بالرقم الأول
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="text-base md:text-lg px-9 py-6 gap-3 font-bold bg-transparent border-[1.5px] border-[#D5A74B] text-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A] shadow-xl transition-all duration-200 rounded-lg"
                asChild
              >
                <a href={contactLinks.phone2}>
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  اتصال بالرقم الثاني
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

export default WarehousesDetailPage;
